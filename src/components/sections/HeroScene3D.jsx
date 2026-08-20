import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, useTexture } from "@react-three/drei";
import birdImg from "../../assets/ara-bird.png";
import "./HeroScene3D.css";

// Real WebGL, not a video file: a full-bleed backdrop behind the centered
// hero copy, with the bird in continuous flight looping above and around
// it -- a genuine orbit, not a one-time perch -- plus a red-and-white
// particle field for depth. No 3D bird model exists (and a cheap rigged one
// would look worse than none), so the bird itself stays a billboard-ish
// textured plane; the loop path (swinging nearer and farther from camera as
// it goes around, and behind the DOM copy on the far side of its arc) is
// what carries the sense of real three-dimensionality, not the flat
// subject itself.
const BIRD_ASPECT = 726 / 440;
const BIRD_HEIGHT = 2.3;
const BIRD_WIDTH = BIRD_HEIGHT / BIRD_ASPECT;
const INTRO_DURATION = 1.4;

const ORBIT_SPEED = 0.2;
const ORBIT_PHASE = -1.1;
const ORBIT_RADIUS_X = 2.3;
const ORBIT_RADIUS_Y = 1.5;
const ORBIT_RADIUS_Z = 0.7;
const ORBIT_CENTER_Y = 0.1;
const ORBIT_CENTER_Z = -0.5;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

// The bird flies a continuous elliptical loop around the centered copy
// rather than settling into a static perch -- the "video" quality the hero
// is going for. On mount it blends in from off-canvas toward wherever that
// loop already is (both driven by the same orbit function), so the arrival
// and the ongoing flight read as one continuous motion, not a hand-off.
function Bird({ introRef }) {
  const rigRef = useRef(null);
  const matRef = useRef(null);
  const texture = useTexture(birdImg);

  useEffect(() => {
    // three.js textures are plain mutable objects by design -- this is the
    // documented way to mark a loaded color/albedo map as sRGB so it
    // doesn't render washed out.
    // eslint-disable-next-line react-hooks/immutability
    texture.colorSpace = THREE.SRGBColorSpace;
  }, [texture]);

  useFrame((state, delta) => {
    const rig = rigRef.current;
    if (!rig) return;

    const theta = state.clock.elapsedTime * ORBIT_SPEED + ORBIT_PHASE;
    const orbitX = Math.cos(theta) * ORBIT_RADIUS_X;
    const orbitY = Math.sin(theta) * ORBIT_RADIUS_Y + ORBIT_CENTER_Y;
    const orbitZ = Math.sin(theta) * ORBIT_RADIUS_Z + ORBIT_CENTER_Z;

    const eased = easeOutCubic(introRef.current);
    rig.position.x = THREE.MathUtils.lerp(3.6, orbitX, eased);
    rig.position.y = THREE.MathUtils.lerp(1.9, orbitY, eased);
    rig.position.z = THREE.MathUtils.lerp(-0.3, orbitZ, eased);
    rig.scale.setScalar(THREE.MathUtils.lerp(0.55, 1, eased));

    const { pointer } = state;
    const lerpSpeed = Math.min(1, delta * 3);
    const bank = Math.sin(theta) * 0.1;
    const targetRotY = bank * 0.6 + pointer.x * 0.1;
    const targetRotX = pointer.y * -0.06;
    const targetRotZ = bank;
    rig.rotation.y += (targetRotY - rig.rotation.y) * lerpSpeed;
    rig.rotation.x += (targetRotX - rig.rotation.x) * lerpSpeed;
    rig.rotation.z += (targetRotZ - rig.rotation.z) * lerpSpeed;

    if (matRef.current) matRef.current.opacity = eased;
  });

  return (
    <group ref={rigRef}>
      <mesh>
        <planeGeometry args={[BIRD_WIDTH, BIRD_HEIGHT]} />
        <meshBasicMaterial ref={matRef} map={texture} transparent alphaTest={0.02} opacity={0} />
      </mesh>
    </group>
  );
}

function ParticleField({ scrollValue }) {
  const fieldRef = useRef(null);

  useFrame((state, delta) => {
    const field = fieldRef.current;
    if (!field) return;
    const scroll = scrollValue();
    const { pointer } = state;
    const lerpSpeed = Math.min(1, delta * 2);
    const targetRotY = pointer.x * 0.25 + scroll * 0.5;
    const targetRotX = pointer.y * -0.1;
    field.rotation.y += (targetRotY - field.rotation.y) * lerpSpeed;
    field.rotation.x += (targetRotX - field.rotation.x) * lerpSpeed;
  });

  return (
    <group ref={fieldRef}>
      <Sparkles count={90} scale={[10, 5.5, 3.5]} size={2.8} speed={0.22} color="#ec5450" opacity={0.45} />
      <Sparkles count={45} scale={[9, 5, 3]} size={4} speed={0.14} color="#ffffff" opacity={0.4} />
    </group>
  );
}

function SceneContent({ scrollValue }) {
  const introRef = useRef(0);

  useFrame((_, delta) => {
    introRef.current = Math.min(1, introRef.current + delta / INTRO_DURATION);
  });

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 4, 5]} intensity={1} />
      <directionalLight position={[-4, -1, 2]} intensity={0.3} color="#ec5450" />
      <pointLight position={[1.5, -1, 2.5]} intensity={0.35} color="#ffffff" />

      <ParticleField scrollValue={scrollValue} />
      <Bird introRef={introRef} />
    </>
  );
}

// `scrollValue` reads a live number each frame (typically a Framer Motion
// MotionValue's `.get()`) without subscribing to it, so scroll-driven
// parallax stays inside the WebGL render loop instead of triggering React
// re-renders on every scroll tick.
export function HeroScene3D({ scrollValue = () => 0 }) {
  return (
    <div className="hero-scene3d" aria-hidden="true">
      <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 5.4], fov: 32 }} gl={{ antialias: true, alpha: true }}>
        <SceneContent scrollValue={scrollValue} />
      </Canvas>
    </div>
  );
}
