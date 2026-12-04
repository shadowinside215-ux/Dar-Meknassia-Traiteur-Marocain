import { MutableRefObject, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import {
  HERO_RECEPTION_IMAGE_PATH,
  HERO_RECEPTION_VIDEO_PATH,
} from '../config/mediaAssets';
import { MEDIA_PLACEHOLDERS } from '../config/mediaPlaceholders';
import { probeWebGLCapabilities } from './hero/heroDepthMap';

export interface HeroMotionState {
  pointerX: number; // -1 to 1 (desktop cursor target)
  pointerY: number; // -1 to 1
  scrollProgress: number; // 0 (top) to 1 (hero scrolled away)
  revealProgress: number; // 0 (initial fade-in) to 1 (fully revealed)
}

export interface Hero3DProps {
  motionRef?: MutableRefObject<HeroMotionState>;
  isVisible?: boolean;
  isMobile?: boolean;
  reducedMotion?: boolean;
  altText?: string;
  imageSrc?: string;
  videoSrc?: string;
  enableVideoLoop?: boolean;
  depthElevation?: number;
}

const VIDEO_ASPECT = 16 / 9;

const CINEMA_VIDEO_VERTEX_SHADER = /* glsl */ `
  uniform vec2 uResolution;
  uniform float uMediaAspect;
  uniform float uZoom;
  uniform float uCurvature;

  varying vec2 vCoverUv;
  varying vec2 vScreenUv;

  vec2 computeCoverUv(vec2 uv, vec2 resolution, float mediaAspect, float zoom) {
    float screenAspect = resolution.x / max(resolution.y, 1.0);
    vec2 scale = vec2(1.0);
    if (screenAspect > mediaAspect) {
      scale.y = mediaAspect / screenAspect;
    } else {
      scale.x = screenAspect / mediaAspect;
    }
    return (uv - 0.5) * (scale / zoom) + 0.5;
  }

  void main() {
    vScreenUv = uv;
    vCoverUv = computeCoverUv(uv, uResolution, uMediaAspect, uZoom);

    // Subtle concave cinema screen curvature so 3D camera sway feels naturally volumetric without warping footage
    vec2 centered = uv - 0.5;
    float radialSq = dot(centered, centered);
    vec3 displaced = position;
    displaced.z += (0.25 - radialSq) * uCurvature;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const CINEMA_VIDEO_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uMedia;
  uniform float uTime;
  uniform vec2 uParallax;
  uniform float uScrollProgress;
  uniform float uReveal;

  varying vec2 vCoverUv;
  varying vec2 vScreenUv;

  void main() {
    // Smooth subtle parallax framing inside the 16:9 overscan margin
    vec2 uv = clamp(
      vCoverUv - vec2(uParallax.x * 0.012, uParallax.y * 0.008) - vec2(0.0, uScrollProgress * 0.018),
      0.002,
      0.998
    );

    vec3 color = texture2D(uMedia, uv).rgb;

    // Preserve original natural video colors, warm lighting, and appetizing food textures
    // Add only a whisper-subtle neutral cinema edge vignette to frame the composition
    float edgeVignette = smoothstep(0.42, 1.12, length((vScreenUv - 0.5) * vec2(1.12, 1.28)));
    color *= mix(1.0, 0.78, edgeVignette);

    color *= mix(0.24, 1.0, uReveal);
    color *= (1.0 - uScrollProgress * 0.2);

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uParallax;
  uniform float uScrollProgress;

  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;

  varying float vAlpha;
  varying float vWarmth;

  void main() {
    vec3 pos = position;

    float rise = mod(pos.y + uTime * aSpeed * 0.14 + 3.2, 6.4) - 3.2;
    pos.y = rise;
    pos.x += sin(uTime * (0.35 + aSpeed * 0.22) + aPhase) * 0.18;
    pos.z += cos(uTime * (0.28 + aSpeed * 0.16) + aPhase * 1.3) * 0.08;

    float depthFactor = clamp((pos.z + 0.5) * 0.55, 0.2, 1.4);
    pos.x -= uParallax.x * 0.28 * depthFactor;
    pos.y -= uParallax.y * 0.16 * depthFactor - uScrollProgress * 0.85 * depthFactor;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float pointSize = aSize * uPixelRatio * (4.6 / max(-mvPosition.z, 1.2));
    gl_PointSize = clamp(pointSize, 2.0, 24.0);

    float edgeFade = smoothstep(-3.1, -1.6, rise) * smoothstep(3.1, 1.6, rise);
    float twinkle = 0.45 + 0.55 * sin(uTime * (1.1 + aSpeed * 0.9) + aPhase * 2.1);
    vAlpha = edgeFade * twinkle * (1.0 - uScrollProgress * 0.75);
    vWarmth = fract(aPhase * 0.37);
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  varying float vAlpha;
  varying float vWarmth;

  void main() {
    vec2 centered = gl_PointCoord - 0.5;
    float dist = length(centered);
    if (dist > 0.5) discard;

    float softDisc = pow(1.0 - dist * 2.0, 2.2);
    vec3 goldLight = mix(vec3(1.0, 0.86, 0.54), vec3(1.0, 0.96, 0.84), vWarmth);

    gl_FragColor = vec4(goldLight, softDisc * vAlpha * 0.28);
  }
`;

interface ReceptionVideoPlaneProps {
  motionRef: MutableRefObject<HeroMotionState>;
  imageSrc: string;
  videoSrc: string;
  enableVideoLoop: boolean;
  isVisible: boolean;
  isMobile: boolean;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  depthElevation?: number;
}

function ReceptionVideoPlane({
  motionRef,
  imageSrc,
  videoSrc,
  enableVideoLoop,
  isVisible,
  isMobile,
  isSoftwareGl,
  reducedMotion,
  depthElevation,
}: ReceptionVideoPlaneProps) {
  const { viewport, size, gl, camera, invalidate } = useThree();
  const posterTexture = useTexture(imageSrc);

  const meshRef = useRef<THREE.Mesh>(null);
  const videoElRef = useRef<HTMLVideoElement | null>(null);
  const videoTextureRef = useRef<THREE.VideoTexture | null>(null);
  const smoothParallax = useRef({ x: 0, y: 0 });
  const elapsedRef = useRef(0);

  useEffect(() => {
    posterTexture.colorSpace = THREE.SRGBColorSpace;
    posterTexture.wrapS = THREE.ClampToEdgeWrapping;
    posterTexture.wrapT = THREE.ClampToEdgeWrapping;
    posterTexture.minFilter = THREE.LinearMipmapLinearFilter;
    posterTexture.magFilter = THREE.LinearFilter;
    posterTexture.anisotropy = isSoftwareGl
      ? 1
      : Math.min(8, gl.capabilities.getMaxAnisotropy());
    posterTexture.needsUpdate = true;
    invalidate();
  }, [posterTexture, gl, isSoftwareGl, invalidate]);

  const resolvedCurvature = depthElevation ?? (isMobile ? 0.14 : 0.22);

  const uniforms = useMemo(
    () => ({
      uMedia: { value: posterTexture as THREE.Texture },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMediaAspect: { value: VIDEO_ASPECT },
      uTime: { value: 0 },
      uParallax: { value: new THREE.Vector2(0, 0) },
      uScrollProgress: { value: 0 },
      uReveal: { value: reducedMotion ? 1 : 0.25 },
      uCurvature: { value: resolvedCurvature },
      uZoom: { value: 1.05 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [posterTexture]
  );

  const geometry = useMemo(
    () => new THREE.PlaneGeometry(1, 1, isMobile ? 20 : 36, isMobile ? 12 : 20),
    [isMobile]
  );

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader: CINEMA_VIDEO_VERTEX_SHADER,
        fragmentShader: CINEMA_VIDEO_FRAGMENT_SHADER,
        depthWrite: true,
      }),
    [uniforms]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  // Mount and bind the uploaded 1080p cloche-reveal video as a Three.js VideoTexture
  useEffect(() => {
    if (!enableVideoLoop || reducedMotion || !videoSrc) {
      material.uniforms.uMedia.value = posterTexture;
      return;
    }

    const video = document.createElement('video');
    video.src = videoSrc;
    video.crossOrigin = 'anonymous';
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.preload = 'auto';
    videoElRef.current = video;

    let disposed = false;

    const attachVideoTexture = () => {
      if (disposed || videoTextureRef.current) return;
      const vidTex = new THREE.VideoTexture(video);
      vidTex.colorSpace = THREE.SRGBColorSpace;
      vidTex.wrapS = THREE.ClampToEdgeWrapping;
      vidTex.wrapT = THREE.ClampToEdgeWrapping;
      vidTex.minFilter = THREE.LinearFilter;
      vidTex.magFilter = THREE.LinearFilter;
      vidTex.generateMipmaps = false;

      videoTextureRef.current = vidTex;
      material.uniforms.uMedia.value = vidTex;
      invalidate();
    };

    const handleCanPlay = () => {
      if (disposed) return;
      video
        .play()
        .then(() => {
          attachVideoTexture();
        })
        .catch(() => {
          if (!disposed) {
            material.uniforms.uMedia.value = posterTexture;
          }
        });
    };

    video.addEventListener('canplay', handleCanPlay, { once: true });
    video.addEventListener('loadeddata', attachVideoTexture, { once: true });
    video.load();

    return () => {
      disposed = true;
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('loadeddata', attachVideoTexture);
      video.pause();
      video.removeAttribute('src');
      video.load();
      videoElRef.current = null;
      if (videoTextureRef.current) {
        videoTextureRef.current.dispose();
        videoTextureRef.current = null;
      }
      material.uniforms.uMedia.value = posterTexture;
    };
  }, [enableVideoLoop, reducedMotion, videoSrc, material, posterTexture, invalidate]);

  // Pause video decoding when hero scrolls out of viewport
  useEffect(() => {
    const video = videoElRef.current;
    if (!video || reducedMotion) return;
    if (isVisible) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isVisible, reducedMotion]);

  useEffect(() => {
    material.uniforms.uResolution.value.set(size.width, size.height);
    material.uniforms.uCurvature.value = resolvedCurvature;
    invalidate();
  }, [material, size.width, size.height, resolvedCurvature, invalidate]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const state = motionRef.current;

    if (!reducedMotion) {
      elapsedRef.current += dt;
    }

    const t = elapsedRef.current;

    const autoX = reducedMotion ? 0 : Math.sin(t * 0.22) * 0.25;
    const autoY = reducedMotion ? 0 : Math.cos(t * 0.17) * 0.18;

    const targetX = reducedMotion
      ? 0
      : isMobile
      ? autoX
      : state.pointerX * 0.65 + autoX * 0.4;
    const targetY = reducedMotion
      ? 0
      : isMobile
      ? autoY
      : state.pointerY * 0.5 + autoY * 0.35;

    smoothParallax.current.x = THREE.MathUtils.damp(
      smoothParallax.current.x,
      targetX,
      3.0,
      dt
    );
    smoothParallax.current.y = THREE.MathUtils.damp(
      smoothParallax.current.y,
      targetY,
      3.0,
      dt
    );

    const scroll = state.scrollProgress;

    // Gentle 3D camera sway & ScrollTrigger push-in
    const camTargetX = smoothParallax.current.x * 0.12;
    const camTargetY = -smoothParallax.current.y * 0.08 + scroll * 0.14;
    const camTargetZ = 5.0 - scroll * 0.45;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetX, 3.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetY, 3.2, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, camTargetZ, 3.2, dt);
    camera.lookAt(0, scroll * 0.06, 0);

    material.uniforms.uTime.value = t;
    material.uniforms.uParallax.value.set(
      smoothParallax.current.x,
      smoothParallax.current.y
    );
    material.uniforms.uScrollProgress.value = scroll;
    material.uniforms.uReveal.value = reducedMotion ? 1.0 : state.revealProgress;
    material.uniforms.uZoom.value = 1.05 + scroll * 0.08;
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      scale={[viewport.width * 1.12, viewport.height * 1.12, 1]}
    />
  );
}

interface GoldenDustParticlesProps {
  motionRef: MutableRefObject<HeroMotionState>;
  isMobile: boolean;
  reducedMotion: boolean;
}

function GoldenDustParticles({
  motionRef,
  isMobile,
  reducedMotion,
}: GoldenDustParticlesProps) {
  const { gl } = useThree();
  const smoothParallax = useRef({ x: 0, y: 0 });
  const elapsedRef = useRef(0);

  const count = reducedMotion ? 0 : isMobile ? 18 : 44;

  const { geometry, material } = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    const seeded = (n: number) => {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
      return s - Math.floor(s);
    };

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (seeded(i * 3 + 1) - 0.5) * 10.5;
      positions[i3 + 1] = (seeded(i * 3 + 2) - 0.5) * 6.0;
      positions[i3 + 2] = 0.25 + seeded(i * 3 + 3) * 1.55;

      sizes[i] = 3.0 + seeded(i * 5 + 4) * 5.8;
      speeds[i] = 0.42 + seeded(i * 7 + 5) * 0.85;
      phases[i] = seeded(i * 11 + 6) * Math.PI * 2;
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geom.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geom.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        uParallax: { value: new THREE.Vector2(0, 0) },
        uScrollProgress: { value: 0 },
      },
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return { geometry: geom, material: mat };
  }, [count, gl]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, rawDelta) => {
    if (count === 0) return;
    const dt = Math.min(rawDelta, 0.05);
    elapsedRef.current += dt;

    const state = motionRef.current;
    smoothParallax.current.x = THREE.MathUtils.damp(
      smoothParallax.current.x,
      isMobile ? Math.sin(elapsedRef.current * 0.21) * 0.25 : state.pointerX,
      2.6,
      dt
    );
    smoothParallax.current.y = THREE.MathUtils.damp(
      smoothParallax.current.y,
      isMobile ? Math.cos(elapsedRef.current * 0.17) * 0.18 : state.pointerY,
      2.6,
      dt
    );

    material.uniforms.uTime.value = elapsedRef.current;
    material.uniforms.uParallax.value.set(
      smoothParallax.current.x,
      smoothParallax.current.y
    );
    material.uniforms.uScrollProgress.value = state.scrollProgress;
  });

  if (count === 0) return null;

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

export function Hero3D({
  motionRef: externalMotionRef,
  isVisible = true,
  isMobile = false,
  reducedMotion = false,
  altText = 'Traiteur Dar Meknassia — Service sous cloche et pastilla royale',
  imageSrc = HERO_RECEPTION_IMAGE_PATH,
  videoSrc = HERO_RECEPTION_VIDEO_PATH,
  enableVideoLoop = true,
  depthElevation,
}: Hero3DProps) {
  const internalMotionRef = useRef<HeroMotionState>({
    pointerX: 0,
    pointerY: 0,
    scrollProgress: 0,
    revealProgress: 1,
  });
  const motionRef = externalMotionRef ?? internalMotionRef;

  const [webglStatus, setWebglStatus] = useState<{
    checked: boolean;
    supported: boolean;
    isSoftwareGl: boolean;
  }>({ checked: false, supported: true, isSoftwareGl: false });
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const cap = probeWebGLCapabilities();
    setWebglStatus({
      checked: true,
      supported: cap.supported,
      isSoftwareGl: cap.isSoftwareGl,
    });
  }, []);

  const showFallbackMedia =
    contextLost || (webglStatus.checked && !webglStatus.supported);

  const dpr: [number, number] = webglStatus.isSoftwareGl
    ? [1, 1]
    : isMobile
    ? [1, 1.5]
    : [1, 2];

  const heroLqip = MEDIA_PLACEHOLDERS.heroReception;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0F0B14]">
      {/* 0ms inline LQIP base layer so hero never flashes blank even on slow Wi-Fi */}
      {heroLqip && (
        <img
          src={heroLqip}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-md"
        />
      )}

      {/* Instant poster base layer; plays native DOM video only when WebGL is unavailable */}
      {showFallbackMedia && enableVideoLoop && !reducedMotion ? (
        <video
          src={videoSrc}
          poster={imageSrc}
          autoPlay
          muted
          loop
          playsInline
          aria-label={altText}
          className="relative w-full h-full object-cover"
        />
      ) : (
        <img
          src={imageSrc}
          alt={altText}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="relative w-full h-full object-cover"
        />
      )}

      {!showFallbackMedia && webglStatus.checked && (
        <div className="absolute inset-0">
          <Canvas
            dpr={dpr}
            frameloop={isVisible && !reducedMotion ? 'always' : 'demand'}
            camera={{ position: [0, 0, 5], fov: 44, near: 0.1, far: 30 }}
            gl={{
              antialias: !webglStatus.isSoftwareGl,
              alpha: true,
              powerPreference: 'high-performance',
              toneMapping: THREE.NoToneMapping,
            }}
            onCreated={({ gl }) => {
              const canvasEl = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              canvasEl.addEventListener('webglcontextlost', onLost, { once: true });
            }}
          >
            <Suspense fallback={null}>
              <ReceptionVideoPlane
                motionRef={motionRef}
                imageSrc={imageSrc}
                videoSrc={videoSrc}
                enableVideoLoop={enableVideoLoop}
                isVisible={isVisible}
                isMobile={isMobile}
                isSoftwareGl={webglStatus.isSoftwareGl}
                reducedMotion={reducedMotion}
                depthElevation={depthElevation}
              />
              <GoldenDustParticles
                motionRef={motionRef}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </Canvas>
        </div>
      )}
    </div>
  );
}

export default Hero3D;
