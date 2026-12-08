import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function SceneObject({ scrollProgress }) {
  const group = useRef(null);

  useFrame(() => {
    if (!group.current) return;
    const progress = scrollProgress.get();
    group.current.rotation.x = progress * 1.8;
    group.current.rotation.y = progress * 3.2;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.5}>
      <group ref={group}>
        <mesh position={[0.8, 0.2, 0]}>
          <torusKnotGeometry args={[1.15, 0.28, 96, 12]} />
          <meshStandardMaterial
            color="#ff1973"
            emissive="#3a0ca3"
            emissiveIntensity={0.25}
            wireframe
          />
        </mesh>
        <mesh position={[-1.2, -1.1, -0.5]} scale={0.38}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#00ffe7" wireframe />
        </mesh>
      </group>
    </Float>
  );
}

export default function ScrollScene({ scrollProgress }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)');
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  if (!enabled) return null;

  return (
    <div className="scroll-scene" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 4, 5]} intensity={18} color="#00ffe7" />
        <Suspense fallback={null}>
          <SceneObject scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
