import { MutableRefObject, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Language } from '../../types';
import { probeWebGLCapabilities } from '../hero/heroDepthMap';
import { createServiceCardTexture, ManagedCardTexture } from './carouselCardTexture';
import { CarouselServiceItem } from './serviceCarouselData';

export interface CarouselMotionRef {
  /** Continuous target card index (may be negative or > count for seamless looping) */
  targetIndex: number;
  /** Smoothed 60 FPS card index interpolated inside useFrame */
  currentIndex: number;
  /** Subtle desktop pointer parallax (-1..1) */
  pointerX: number;
  pointerY: number;
}

interface ServicesCarouselSceneProps {
  items: CarouselServiceItem[];
  lang: Language;
  motionRef: MutableRefObject<CarouselMotionRef>;
  isVisible: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  onActiveIndexChange: (index: number) => void;
  onCardClick: (index: number, item: CarouselServiceItem) => void;
}

// Strict 3:4 portrait aspect ratio matching the 900x1200 / 680x906 card textures 1:1 (zero distortion)
const CARD_WIDTH = 2.4;
const CARD_HEIGHT = 3.2;
const CAMERA_FOV = 36;
const HALF_FOV_TAN = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV * 0.5));

const CARD_VERTEX_SHADER = /* glsl */ `
  uniform float uCurve;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    // Gentle cylindrical arc matching the 3D carousel curvature
    float dx = uv.x - 0.5;
    pos.z -= dx * dx * uCurve;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const CARD_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uMap;
  uniform float uFocus;
  uniform float uHover;
  uniform float uOpacity;
  uniform float uTime;

  varying vec2 vUv;

  float roundedBoxSdf(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    // Crisp anti-aliased architectural corners matching exact 3:4 card proportion
    vec2 aspectPos = (vUv - 0.5) * vec2(0.75, 1.0);
    float sdf = roundedBoxSdf(aspectPos, vec2(0.374, 0.499), 0.013);
    float mask = 1.0 - smoothstep(-0.0025, 0.0025, sdf);
    if (mask < 0.01) discard;

    vec4 tex = texture2D(uMap, vUv);
    vec3 color = tex.rgb;

    // Realistic depth-based darkening: central card stays bright & crisp, receding cards darken smoothly
    float focusCurve = pow(clamp(uFocus, 0.0, 1.0), 1.45);
    float luminanceScale = mix(0.22, 1.02, focusCurve);
    vec3 shadowPlum = vec3(0.055, 0.018, 0.11);

    float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
    vec3 muted = mix(vec3(luma), color, mix(0.64, 1.02, focusCurve));
    color = mix(shadowPlum, muted * luminanceScale, mix(0.56, 1.0, focusCurve));

    // Gentle champagne-gold highlight glide across active / hovered card
    float sheenAxis = (vUv.x * 0.75 + vUv.y * 0.55) - (0.62 + sin(uTime * 0.7) * 0.14);
    float sheen = exp(-sheenAxis * sheenAxis * 20.0) * (uFocus * 0.04 + uHover * 0.075);
    color += vec3(0.98, 0.88, 0.62) * sheen;

    // Subtle warm gold rim emphasis on centered / hovered card
    float edgeDist = max(abs(vUv.x - 0.5) * 2.0, abs(vUv.y - 0.5) * 2.0);
    float rimHighlight = smoothstep(0.93, 1.0, edgeDist) * (uFocus * 0.14 + uHover * 0.16);
    color += vec3(0.92, 0.78, 0.42) * rimHighlight;

    gl_FragColor = vec4(color, mask * uOpacity);
    #include <colorspace_fragment>
  }
`;

const STAGE_GLOW_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;

  void main() {
    float dist = length(vUv - 0.5) * 2.0;
    float radial = exp(-dist * dist * 3.8);
    float ringBand = exp(-pow((dist - 0.74) * 18.0, 2.0)) * 0.34;
    vec3 plum = vec3(0.22, 0.08, 0.40);
    vec3 gold = vec3(0.86, 0.71, 0.32);
    vec3 col = mix(plum, gold, ringBand * 1.4);
    float alpha = clamp(radial * 0.34 + ringBand * 0.40, 0.0, 0.62) * smoothstep(1.0, 0.82, dist);
    gl_FragColor = vec4(col, alpha);
  }
`;

const DUST_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSize;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.45 + aPhase) * 0.15;
    pos.x += cos(uTime * 0.32 + aPhase * 1.3) * 0.11;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * uPixelRatio * (5.2 / max(-mvPos.z, 1.5)), 1.5, 14.0);
    vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.15 + aPhase * 2.0));
  }
`;

const DUST_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float soft = pow(1.0 - d * 2.0, 2.2);
    gl_FragColor = vec4(0.96, 0.84, 0.52, soft * vAlpha * 0.32);
  }
`;

function StudioEnvironmentRig() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      envRT.dispose();
    };
  }, [gl, scene]);

  return null;
}

interface CircularCardMeshProps {
  index: number;
  count: number;
  item: CarouselServiceItem;
  lang: Language;
  isMobile: boolean;
  isSoftwareGl: boolean;
  cylinderRadius: number;
  motionRef: MutableRefObject<CarouselMotionRef>;
  sharedFaceGeometry: THREE.PlaneGeometry;
  sharedShadowGeometry: THREE.PlaneGeometry;
  sharedFrameGeometries: {
    topBottom: THREE.BoxGeometry;
    leftRight: THREE.BoxGeometry;
  };
  onCardClick: (index: number, item: CarouselServiceItem) => void;
}

function CircularCardMesh({
  index,
  count,
  item,
  lang,
  isMobile,
  isSoftwareGl,
  cylinderRadius,
  motionRef,
  sharedFaceGeometry,
  sharedShadowGeometry,
  sharedFrameGeometries,
  onCardClick,
}: CircularCardMeshProps) {
  const { gl, invalidate } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const hoveredRef = useRef(false);
  const hoverSmoothRef = useRef(0);
  const focusRef = useRef(index === 0 ? 1 : 0);

  const managedTexture = useMemo<ManagedCardTexture>(() => {
    const maxAniso = isSoftwareGl ? 1 : gl.capabilities.getMaxAnisotropy();
    return createServiceCardTexture(item, lang, maxAniso, isMobile, () => {
      invalidate();
    });
  }, [item, lang, isMobile, isSoftwareGl, gl, invalidate]);

  useEffect(() => {
    return () => {
      managedTexture.dispose();
    };
  }, [managedTexture]);

  const faceMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: managedTexture.texture },
          uCurve: { value: isMobile ? 0.12 : 0.15 },
          uFocus: { value: index === 0 ? 1 : 0 },
          uHover: { value: 0 },
          uOpacity: { value: 1 },
          uTime: { value: 0 },
        },
        vertexShader: CARD_VERTEX_SHADER,
        fragmentShader: CARD_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: true,
        side: THREE.FrontSide,
      }),
    [managedTexture.texture, index, isMobile]
  );

  const goldFrameMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#D8B550'),
        emissive: new THREE.Color('#6F5010'),
        emissiveIntensity: 0.18,
        metalness: 0.9,
        roughness: 0.24,
        transparent: true,
        opacity: 0.92,
      }),
    []
  );

  const shadowMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#090212'),
        transparent: true,
        opacity: 0.4,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => {
    return () => {
      faceMaterial.dispose();
      goldFrameMaterial.dispose();
      shadowMaterial.dispose();
    };
  }, [faceMaterial, goldFrameMaterial, shadowMaterial]);

  useFrame((state, rawDelta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(rawDelta, 0.05);
    const stepAngle = (Math.PI * 2) / count;
    const rawAngle = (index - motionRef.current.currentIndex) * stepAngle;

    const normalizedAngle = Math.atan2(Math.sin(rawAngle), Math.cos(rawAngle));
    const cosA = Math.cos(normalizedAngle);
    const sinA = Math.sin(normalizedAngle);

    const focus = Math.max(0, (cosA + 1) * 0.5);
    const sharpFocus = Math.pow(focus, 2.0);
    focusRef.current = focus;

    hoverSmoothRef.current = THREE.MathUtils.damp(
      hoverSmoothRef.current,
      !isMobile && hoveredRef.current && cosA > 0.25 ? 1 : 0,
      8.0,
      dt
    );

    const liftY = (sharpFocus - 0.35) * (isMobile ? 0.1 : 0.15) + hoverSmoothRef.current * 0.1;
    const zPull = hoverSmoothRef.current * 0.12;

    group.position.set(
      sinA * cylinderRadius,
      liftY,
      cosA * cylinderRadius - cylinderRadius + zPull
    );

    // Genuine tangential cylindrical perspective on side cards
    group.rotation.set(
      isMobile ? 0 : -motionRef.current.pointerY * 0.03 * sharpFocus,
      normalizedAngle * 0.92,
      0
    );

    const cardScale = 0.89 + sharpFocus * 0.13 + hoverSmoothRef.current * 0.025;
    group.scale.setScalar(cardScale);

    // Smoothly fade distant rear cards so the foreground central card remains crisp & unobstructed
    const cardOpacity = THREE.MathUtils.smoothstep(cosA, -0.78, -0.18);
    group.visible = cardOpacity > 0.02;

    faceMaterial.uniforms.uFocus.value = focus;
    faceMaterial.uniforms.uHover.value = hoverSmoothRef.current;
    faceMaterial.uniforms.uOpacity.value = cardOpacity;
    faceMaterial.uniforms.uTime.value = state.clock.elapsedTime;

    goldFrameMaterial.opacity = cardOpacity * (0.28 + sharpFocus * 0.72);
    goldFrameMaterial.emissiveIntensity = 0.08 + sharpFocus * 0.4 + hoverSmoothRef.current * 0.3;
    shadowMaterial.opacity = cardOpacity * (0.16 + sharpFocus * 0.32);
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (isMobile) return;
    e.stopPropagation();
    if (focusRef.current > 0.42) {
      hoveredRef.current = true;
      document.body.style.cursor = 'pointer';
    }
  };

  const handlePointerOut = () => {
    if (isMobile) return;
    hoveredRef.current = false;
    document.body.style.cursor = '';
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (focusRef.current > 0.38) {
      onCardClick(index, item);
    }
  };

  const halfW = CARD_WIDTH / 2;
  const halfH = CARD_HEIGHT / 2;
  const rimZ = -0.024;

  return (
    <group ref={groupRef}>
      <mesh
        geometry={sharedShadowGeometry}
        material={shadowMaterial}
        position={[0, -0.06, -0.08]}
      />

      <mesh
        geometry={sharedFaceGeometry}
        material={faceMaterial}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      />

      {/* 4-part brushed champagne-gold metallic perimeter frame */}
      <mesh
        geometry={sharedFrameGeometries.topBottom}
        material={goldFrameMaterial}
        position={[0, halfH + 0.015, rimZ]}
      />
      <mesh
        geometry={sharedFrameGeometries.topBottom}
        material={goldFrameMaterial}
        position={[0, -(halfH + 0.015), rimZ]}
      />
      <mesh
        geometry={sharedFrameGeometries.leftRight}
        material={goldFrameMaterial}
        position={[-(halfW + 0.015), 0, rimZ - 0.022]}
      />
      <mesh
        geometry={sharedFrameGeometries.leftRight}
        material={goldFrameMaterial}
        position={[halfW + 0.015, 0, rimZ - 0.022]}
      />
    </group>
  );
}

interface CarouselRigProps {
  items: CarouselServiceItem[];
  lang: Language;
  motionRef: MutableRefObject<CarouselMotionRef>;
  isMobile: boolean;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  onActiveIndexChange: (index: number) => void;
  onCardClick: (index: number, item: CarouselServiceItem) => void;
}

function CarouselRig({
  items,
  lang,
  motionRef,
  isMobile,
  isSoftwareGl,
  reducedMotion,
  onActiveIndexChange,
  onCardClick,
}: CarouselRigProps) {
  const { camera, gl, size } = useThree();
  const stageRingRef = useRef<THREE.Mesh>(null);
  const lastReportedIdx = useRef<number>(0);

  // Adapt cylinder radius cleanly to screen width (320px–430px mobile, tablet, desktop)
  const cylinderRadius = size.width < 480 ? 3.68 : size.width < 1024 ? 4.2 : 4.68;

  const sharedFaceGeometry = useMemo(
    () => new THREE.PlaneGeometry(CARD_WIDTH, CARD_HEIGHT, isMobile ? 8 : 16, isMobile ? 2 : 4),
    [isMobile]
  );
  const sharedShadowGeometry = useMemo(
    () => new THREE.PlaneGeometry(CARD_WIDTH + 0.2, CARD_HEIGHT + 0.2),
    []
  );
  const sharedFrameGeometries = useMemo(
    () => ({
      topBottom: new THREE.BoxGeometry(CARD_WIDTH + 0.056, 0.028, 0.03),
      leftRight: new THREE.BoxGeometry(0.028, CARD_HEIGHT + 0.056, 0.03),
    }),
    []
  );

  const { floorGeo, floorMat, railGeo, railMat, dustGeo, dustMat } = useMemo(() => {
    const fGeo = new THREE.PlaneGeometry(cylinderRadius * 3.0, cylinderRadius * 3.0);
    const fMat = new THREE.ShaderMaterial({
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: STAGE_GLOW_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });

    const rGeo = new THREE.RingGeometry(cylinderRadius - 0.022, cylinderRadius + 0.022, isMobile ? 64 : 96);
    const rMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#E5C76B'),
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const dustCount = reducedMotion ? 0 : isMobile ? 12 : 34;
    const dGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(dustCount * 3);
    const sizes = new Float32Array(dustCount);
    const phases = new Float32Array(dustCount);

    const seeded = (n: number) => {
      const s = Math.sin(n * 91.3 + 47.9) * 43758.5453;
      return s - Math.floor(s);
    };

    for (let i = 0; i < dustCount; i++) {
      const angle = seeded(i * 3 + 1) * Math.PI * 2;
      const dist = cylinderRadius * (0.62 + seeded(i * 3 + 2) * 0.7);
      positions[i * 3] = Math.sin(angle) * dist;
      positions[i * 3 + 1] = (seeded(i * 3 + 3) - 0.5) * 3.6;
      positions[i * 3 + 2] = Math.cos(angle) * dist - cylinderRadius + 0.35;
      sizes[i] = 2.4 + seeded(i * 5 + 4) * 3.8;
      phases[i] = seeded(i * 7 + 5) * Math.PI * 2;
    }

    dGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    dGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    dGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const dMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      },
      vertexShader: DUST_VERTEX_SHADER,
      fragmentShader: DUST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return {
      floorGeo: fGeo,
      floorMat: fMat,
      railGeo: rGeo,
      railMat: rMat,
      dustGeo: dGeo,
      dustMat: dMat,
    };
  }, [gl, cylinderRadius, isMobile, reducedMotion]);

  useEffect(() => {
    return () => {
      sharedFaceGeometry.dispose();
      sharedShadowGeometry.dispose();
      sharedFrameGeometries.topBottom.dispose();
      sharedFrameGeometries.leftRight.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      railGeo.dispose();
      railMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      document.body.style.cursor = '';
    };
  }, [
    sharedFaceGeometry,
    sharedShadowGeometry,
    sharedFrameGeometries,
    floorGeo,
    floorMat,
    railGeo,
    railMat,
    dustGeo,
    dustMat,
  ]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const m = motionRef.current;

    // Frame-rate independent exponential damping for smooth rotational momentum
    m.currentIndex = reducedMotion
      ? m.targetIndex
      : THREE.MathUtils.damp(m.currentIndex, m.targetIndex, isMobile ? 8.2 : 7.2, dt);

    const n = items.length;
    const wrapped = ((Math.round(m.currentIndex) % n) + n) % n;
    if (wrapped !== lastReportedIdx.current) {
      lastReportedIdx.current = wrapped;
      onActiveIndexChange(wrapped);
    }

    // Exact projective frustum fit so the central 3:4 card ALWAYS fits inside 320px–1440px+ viewports
    const aspect = Math.max(0.55, size.width / Math.max(size.height, 1));
    const neededForHeight = (CARD_HEIGHT * (isMobile ? 1.18 : 1.22)) / (2 * HALF_FOV_TAN);
    const widthFactor = size.width <= 360 ? 1.44 : size.width <= 460 ? 1.54 : 1.72;
    const neededForWidth = (CARD_WIDTH * widthFactor) / (2 * HALF_FOV_TAN * aspect);
    const targetCamZ = Math.max(6.25, Math.min(11.0, Math.max(neededForHeight, neededForWidth)));

    const targetCamX = isMobile ? 0 : m.pointerX * 0.25;
    const targetCamY = (isMobile ? 0.04 : 0.09) - (isMobile ? 0 : m.pointerY * 0.11);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 4.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 4.5, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 5.5, dt);
    camera.lookAt(0, -0.02, -0.42);

    if (stageRingRef.current) {
      stageRingRef.current.rotation.z = m.currentIndex * ((Math.PI * 2) / n);
    }

    dustMat.uniforms.uTime.value = state.clock.elapsedTime;
  });

  const stageY = -(CARD_HEIGHT / 2) - 0.36;

  return (
    <>
      <StudioEnvironmentRig />
      <fog attach="fog" args={['#140726', 6.8, 17.5]} />

      <hemisphereLight args={['#EDE4FF', '#1C0933', 0.95]} />
      <directionalLight position={[2.8, 4.2, 6.0]} intensity={1.75} color="#FFF3D6" />
      <pointLight position={[-4.5, 1.5, 2.5]} intensity={1.05} color="#B892F5" distance={14} />
      <pointLight position={[0, -2.2, 2.8]} intensity={0.8} color="#E5C76B" distance={10} />

      <mesh
        geometry={floorGeo}
        material={floorMat}
        position={[0, stageY - 0.02, -cylinderRadius]}
        rotation={[-Math.PI / 2, 0, 0]}
      />
      <mesh
        ref={stageRingRef}
        geometry={railGeo}
        material={railMat}
        position={[0, stageY, -cylinderRadius]}
        rotation={[-Math.PI / 2, 0, 0]}
      />

      {!reducedMotion && <points geometry={dustGeo} material={dustMat} frustumCulled={false} />}

      <group>
        {items.map((item, idx) => (
          <CircularCardMesh
            key={item.id}
            index={idx}
            count={items.length}
            item={item}
            lang={lang}
            isMobile={isMobile}
            isSoftwareGl={isSoftwareGl}
            cylinderRadius={cylinderRadius}
            motionRef={motionRef}
            sharedFaceGeometry={sharedFaceGeometry}
            sharedShadowGeometry={sharedShadowGeometry}
            sharedFrameGeometries={sharedFrameGeometries}
            onCardClick={onCardClick}
          />
        ))}
      </group>
    </>
  );
}

export function ServicesCarouselScene({
  items,
  lang,
  motionRef,
  isVisible,
  isMobile,
  reducedMotion,
  onActiveIndexChange,
  onCardClick,
}: ServicesCarouselSceneProps) {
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

  if (contextLost || (webglStatus.checked && !webglStatus.supported)) {
    return null;
  }

  // Cap DPR tightly on mobile to conserve GPU bandwidth & maintain fluid 60 FPS
  const dpr: [number, number] = webglStatus.isSoftwareGl
    ? [1, 1]
    : isMobile
    ? [1, 1.35]
    : [1, 2];

  return (
    <div className="w-full h-full">
      {webglStatus.checked && (
        <Canvas
          dpr={dpr}
          frameloop={isVisible && !reducedMotion ? 'always' : 'demand'}
          camera={{ position: [0, 0.08, isMobile ? 7.4 : 6.5], fov: CAMERA_FOV, near: 0.1, far: 30 }}
          gl={{
            antialias: !webglStatus.isSoftwareGl,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          onCreated={({ gl }) => {
            const canvasEl = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvasEl.addEventListener('webglcontextlost', handleLost, { once: true });
          }}
        >
          <CarouselRig
            items={items}
            lang={lang}
            motionRef={motionRef}
            isMobile={isMobile}
            isSoftwareGl={webglStatus.isSoftwareGl}
            reducedMotion={reducedMotion}
            onActiveIndexChange={onActiveIndexChange}
            onCardClick={onCardClick}
          />
        </Canvas>
      )}
    </div>
  );
}
