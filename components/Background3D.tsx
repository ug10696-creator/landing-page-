
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ParticleSphere() {
  const ref = useRef<THREE.Points>(null!);
  
  // Generate particles in a sphere
  const count = 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.8;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    // Continuous slow rotation
    ref.current.rotation.x += delta * 0.05;
    ref.current.rotation.y += delta * 0.08;
    
    // Gentle floating/breathing motion
    const time = state.clock.getElapsedTime();
    ref.current.position.y = Math.sin(time * 0.2) * 0.1; // Slow vertical float
    
    // Subtle scale pulsation (breathing effect)
    const scale = 1 + Math.sin(time * 0.5) * 0.03;
    ref.current.scale.set(scale, scale, scale);
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3}>
        <PointMaterial
          transparent
          color="#8B5CF6"
          size={0.025}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function DustMotes() {
  const ref = useRef<THREE.Points>(null!);
  const count = 1500;
  
  // Generate random particles across a wide field
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    // Subtle complex rotation for organic drift
    ref.current.rotation.y -= delta * 0.03;
    ref.current.rotation.x += delta * 0.01;
    ref.current.rotation.z += delta * 0.01;
    
    // Wave-like floating motion
    const time = state.clock.getElapsedTime();
    ref.current.position.y = Math.cos(time * 0.15) * 0.3;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#60A5FA"
        size={0.015}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.4}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function StarField() {
  const ref = useRef<THREE.Points>(null!);
  const count = 1000;
  
  // Generate stars in the distance
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 10 + Math.random() * 20; // Radius between 10 and 30
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    // Very slow background rotation
    ref.current.rotation.y += delta * 0.01;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#E0F2FE"
        size={0.03}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.5}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

const Background3D: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} gl={{ antialias: false }}>
        <ambientLight intensity={0.5} />
        <ParticleSphere />
        <DustMotes />
        <StarField />
      </Canvas>
    </div>
  );
};

export default Background3D;
        