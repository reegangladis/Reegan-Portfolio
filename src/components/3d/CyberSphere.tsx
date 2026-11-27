import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { isReducedMotion } from '../../utils/animations';

export const CyberSphere: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Points>(null);
  const innerSphereRef = useRef<THREE.Mesh>(null);
  const pulseCoreRef = useRef<THREE.Mesh>(null);
  const outerRing1Ref = useRef<THREE.LineSegments>(null);
  const outerRing2Ref = useRef<THREE.LineSegments>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Generate neural nodes and connections using Fibonacci sphere algorithm with mobile adaptive density
  const { nodePositions, linePositions, particlePositions } = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const nodeCount = isMobile ? 75 : 135;
    const radius = 2.05;
    const nodes: THREE.Vector3[] = [];
    const phi = Math.PI * (Math.sqrt(5) - 1); // Golden ratio angle

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      nodes.push(new THREE.Vector3(x * radius, y * radius, z * radius));
    }

    // Connect nodes within a maximum distance
    const lines: number[] = [];
    const maxDistance = isMobile ? 1.1 : 0.92;

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist < maxDistance) {
          lines.push(nodes[i].x, nodes[i].y, nodes[i].z);
          lines.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }

    // Node coordinates array
    const nodeCoords = new Float32Array(nodes.length * 3);
    for (let i = 0; i < nodes.length; i++) {
      nodeCoords[i * 3] = nodes[i].x;
      nodeCoords[i * 3 + 1] = nodes[i].y;
      nodeCoords[i * 3 + 2] = nodes[i].z;
    }

    // Ambient floating dust particles
    const particleCount = isMobile ? 80 : 200;
    const pCoords = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const pRadius = 2.4 + Math.random() * 1.4;
      const height = (Math.random() - 0.5) * 3.0;
      pCoords[i * 3] = Math.cos(theta) * pRadius;
      pCoords[i * 3 + 1] = height;
      pCoords[i * 3 + 2] = Math.sin(theta) * pRadius;
    }

    return {
      nodePositions: nodeCoords,
      linePositions: new Float32Array(lines),
      particlePositions: pCoords,
    };
  }, []);

  // Frame animation loop using R3F normalized state.pointer (-1..1)
  // Clamped safely so moving the cursor never translates the sphere off-screen
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const reduced = isReducedMotion();
    const pointerX = THREE.MathUtils.clamp(state.pointer.x || 0, -1, 1);
    const pointerY = THREE.MathUtils.clamp(state.pointer.y || 0, -1, 1);

    if (!reduced) {
      const speedMultiplier = isHovered ? 0.32 : 0.18;
      groupRef.current.rotation.y += delta * speedMultiplier;

      // Subtle tilt following cursor instead of shifting position away
      const targetRotX = THREE.MathUtils.clamp(-pointerY * 0.25, -0.3, 0.3);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX + Math.sin(state.clock.elapsedTime * 0.25) * 0.06,
        0.05
      );

      if (outerRing1Ref.current) {
        outerRing1Ref.current.rotation.z += delta * 0.22;
        outerRing1Ref.current.rotation.x -= delta * 0.1;
      }
      if (outerRing2Ref.current) {
        outerRing2Ref.current.rotation.y -= delta * 0.28;
        outerRing2Ref.current.rotation.z += delta * 0.15;
      }
      if (particlesRef.current) {
        particlesRef.current.rotation.y -= delta * 0.06;
      }
      if (innerSphereRef.current) {
        const hoverScale = isHovered ? 1.05 : 1.0;
        const scale = hoverScale + Math.sin(state.clock.elapsedTime * 2) * 0.03;
        innerSphereRef.current.scale.set(scale, scale, scale);
      }
      if (pulseCoreRef.current) {
        const corePulse = 0.95 + Math.sin(state.clock.elapsedTime * 2.5) * 0.08;
        pulseCoreRef.current.scale.set(corePulse, corePulse, corePulse);
      }
    }

    // Safe, clamped micro-parallax strictly bounded inside [-0.18, 0.18] world units
    const targetPosX = THREE.MathUtils.clamp(pointerX * 0.18, -0.18, 0.18);
    const targetPosY = THREE.MathUtils.clamp(pointerY * 0.18, -0.18, 0.18);
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPosX, 0.06);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPosY, 0.06);
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
    >
      {/* Inner AI Neural Energy Nucleus */}
      <mesh ref={pulseCoreRef}>
        <icosahedronGeometry args={[0.75, 2]} />
        <meshBasicMaterial
          color="#8B5CF6"
          wireframe
          transparent
          opacity={isHovered ? 0.28 : 0.16}
        />
      </mesh>

      {/* Central Inner Hologram Sphere */}
      <mesh ref={innerSphereRef}>
        <sphereGeometry args={[1.38, 28, 28]} />
        <meshBasicMaterial
          color="#00F0FF"
          wireframe
          transparent
          opacity={isHovered ? 0.22 : 0.13}
        />
      </mesh>

      {/* Neural Network Nodes */}
      <points ref={coreRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodePositions.length / 3}
            array={nodePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isHovered ? 0.078 : 0.065}
          color="#00F0FF"
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Neural Network Interconnecting Lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={isHovered ? 0.42 : 0.30}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Orbital Ring 1: Inclined Cyan Ring */}
      <lineSegments ref={outerRing1Ref} rotation={[Math.PI / 4, 0, Math.PI / 6]}>
        <ringGeometry args={[2.75, 2.775, 72]} />
        <lineBasicMaterial
          color="#00F0FF"
          transparent
          opacity={isHovered ? 0.65 : 0.45}
        />
      </lineSegments>

      {/* Orbital Ring 2: Inclined Violet Ring */}
      <lineSegments ref={outerRing2Ref} rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
        <ringGeometry args={[3.1, 3.125, 72]} />
        <lineBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={isHovered ? 0.55 : 0.38}
        />
      </lineSegments>

      {/* Ambient Floating Dust Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.038}
          color="#55F7FF"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Dynamic Lighting Setup */}
      <pointLight position={[5, 4, 5]} color="#00F0FF" intensity={isHovered ? 3.2 : 2.5} distance={15} />
      <pointLight position={[-5, -4, -5]} color="#8B5CF6" intensity={isHovered ? 3.4 : 2.8} distance={15} />
      <ambientLight intensity={0.45} />
    </group>
  );
};
