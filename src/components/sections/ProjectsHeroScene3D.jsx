import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox, ContactShadows } from "@react-three/drei";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import "./ProjectsHeroScene3D.css";

// Real WebGL geometry, not CSS transforms: a floating dark "panel" (stands in
// for the product screen — no photography, no stock assets), an orbiting
// ring, a faceted red "AI" node, and two small marker spheres, all lit with
// a plain three-light rig (no HDRI fetch, so this never depends on network).
// The whole group's rotation/position is driven every frame by the hero's
// own scroll progress plus the live pointer position from R3F, so depth
// comes from real perspective, not a layered illusion.
function SceneContent({ scrollRef, reducedMotion }) {
  const groupRef = useRef(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const lerpSpeed = Math.min(1, delta * 3);
    const scroll = scrollRef.current;

    const targetRotY = 0.18 + (reducedMotion ? 0 : scroll * 0.55 + pointer.x * 0.22);
    const targetRotX = reducedMotion ? 0 : pointer.y * -0.1;
    group.rotation.y += (targetRotY - group.rotation.y) * lerpSpeed;
    group.rotation.x += (targetRotX - group.rotation.x) * lerpSpeed;

    const targetY = reducedMotion ? 0 : -scroll * 1.05;
    group.position.y += (targetY - group.position.y) * lerpSpeed;

    const targetScale = 1 + (reducedMotion ? 0 : scroll * 0.1);
    group.scale.x += (targetScale - group.scale.x) * lerpSpeed;
    group.scale.y = group.scale.z = group.scale.x;
  });

  const floatProps = (speed, intensity, rot) =>
    reducedMotion ? { speed: 0, floatIntensity: 0, rotationIntensity: 0 } : { speed, floatIntensity: intensity, rotationIntensity: rot };

  return (
    <group ref={groupRef}>
      <Float {...floatProps(1.3, 0.5, 0.2)}>
        <group>
          <RoundedBox args={[2.5, 1.6, 0.1]} radius={0.09} smoothness={4}>
            <meshStandardMaterial color="#161217" roughness={0.4} metalness={0.2} />
          </RoundedBox>
          <RoundedBox args={[2.56, 1.66, 0.02]} radius={0.09} smoothness={4} position={[0, 0, -0.06]}>
            <meshStandardMaterial color="#e12b27" roughness={0.45} metalness={0.1} />
          </RoundedBox>
        </group>
      </Float>

      <Float {...floatProps(1.7, 0.9, 0.35)}>
        <mesh position={[1.85, 1.05, 0.55]} rotation={[0.6, 0.3, 0]}>
          <torusGeometry args={[0.5, 0.04, 20, 72]} />
          <meshStandardMaterial color="#cfc9c8" roughness={0.5} metalness={0.25} />
        </mesh>
      </Float>

      <Float {...floatProps(2, 1.1, 0.55)}>
        <mesh position={[-1.75, -0.85, 0.4]}>
          <icosahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial color="#e12b27" roughness={0.3} metalness={0.3} emissive="#e12b27" emissiveIntensity={0.18} />
        </mesh>
      </Float>

      <Float {...floatProps(1.5, 0.7, 0.25)}>
        <mesh position={[1.55, -0.95, 0.15]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.35} metalness={0.05} />
        </mesh>
      </Float>

      <Float {...floatProps(1.1, 0.45, 0.15)}>
        <mesh position={[-1.4, 1.15, -0.35]}>
          <sphereGeometry args={[0.08, 20, 20]} />
          <meshStandardMaterial color="#dcdee6" roughness={0.55} metalness={0} />
        </mesh>
      </Float>
    </group>
  );
}

export function ProjectsHeroScene3D({ sectionRef }) {
  const scrollRef = useRef(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    let frame = null;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const raw = -rect.top / rect.height;
      scrollRef.current = Math.min(1, Math.max(0, raw));
      frame = null;
    };

    const handle = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    handle();
    window.addEventListener("scroll", handle, { passive: true });
    window.addEventListener("resize", handle);
    return () => {
      window.removeEventListener("scroll", handle);
      window.removeEventListener("resize", handle);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sectionRef]);

  return (
    <div className="projects-hero-scene3d" aria-hidden="true">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 5.2], fov: 38 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 5]} intensity={1.1} />
        <directionalLight position={[-4, -2, 2]} intensity={0.3} color="#ffb3ac" />
        <pointLight position={[0, -2, 3]} intensity={0.35} color="#e12b27" />
        <SceneContent scrollRef={scrollRef} reducedMotion={reducedMotion} />
        <ContactShadows position={[0, -1.3, 0]} opacity={0.26} scale={7} blur={2.4} far={2.2} />
      </Canvas>
    </div>
  );
}
