import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Box, Sphere, Torus, Octahedron } from '@react-three/drei';
import * as THREE from 'three';

// 3D Logo Text Component
function Logo3DText({ text, position, color = '#00d4ff' }) {
  const textRef = useRef();
  const groupRef = useRef();
  
  useFrame((state) => {
    if (textRef.current && groupRef.current) {
      const time = state.clock.elapsedTime;
      
      // Floating animation
      groupRef.current.position.y = position[1] + Math.sin(time * 1.5 + position[0]) * 0.1;
      groupRef.current.position.x = position[0] + Math.cos(time * 1.2 + position[1]) * 0.05;
      
      // Gentle rotation
      groupRef.current.rotation.y = Math.sin(time * 0.5) * 0.1;
      groupRef.current.rotation.x = Math.cos(time * 0.3) * 0.05;
      
      // Scale pulsing
      const scale = 1 + Math.sin(time * 2) * 0.05;
      groupRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Main text */}
      <Text
        ref={textRef}
        fontSize={0.8}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="/fonts/JetBrainsMono-Regular.woff"
        position={[0, 0, 0]}
      >
        {text}
      </Text>
      
      {/* Glow effect behind text */}
      <Text
        fontSize={0.85}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="/fonts/JetBrainsMono-Regular.woff"
        position={[0, 0, -0.01]}
        opacity={0.3}
      >
        {text}
      </Text>
    </group>
  );
}

// 3D Logo Icon Component
function Logo3DIcon({ position, color = '#00d4ff' }) {
  const meshRef = useRef();
  const groupRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current && groupRef.current) {
      const time = state.clock.elapsedTime;
      
      // Complex 3D rotation
      groupRef.current.rotation.y += 0.02;
      groupRef.current.rotation.x += 0.01;
      groupRef.current.rotation.z += 0.005;
      
      // Orbital movement
      groupRef.current.position.y = position[1] + Math.sin(time * 2 + position[0]) * 0.2;
      groupRef.current.position.x = position[0] + Math.cos(time * 1.5 + position[1]) * 0.1;
      groupRef.current.position.z = position[2] + Math.sin(time * 1.8 + position[0]) * 0.1;
      
      // Scale pulsing
      const scale = 1 + Math.sin(time * 3) * 0.1;
      groupRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Main logo shape - combination of geometric forms */}
      <Box args={[0.3, 0.3, 0.3]} ref={meshRef}>
        <meshStandardMaterial 
          color={color} 
          transparent 
          opacity={0.8}
          emissive={color}
          emissiveIntensity={0.4}
        />
      </Box>
      
      {/* Rotating ring around the logo */}
      <Torus args={[0.4, 0.05, 8, 16]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial 
          color={color} 
          transparent 
          opacity={0.6}
          emissive={color}
          emissiveIntensity={0.6}
        />
      </Torus>
      
      {/* Inner sphere */}
      <Sphere args={[0.15, 16, 16]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.9}
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </Sphere>
      
      {/* Floating particles around the logo */}
      {[...Array(6)].map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 0.6;
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}>
            <Sphere args={[0.03, 8, 8]} />
            <meshStandardMaterial 
              color={color} 
              transparent 
              opacity={0.7}
              emissive={color}
              emissiveIntensity={0.5}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// Floating Code Elements around the logo
function FloatingCodeElements() {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      groupRef.current.rotation.y += 0.01;
      groupRef.current.position.y = Math.sin(time * 0.8) * 0.1;
    }
  });

  const codeElements = ['<', '/>', '{', '}', '()', '=>', '[]', '++'];
  
  return (
    <group ref={groupRef}>
      {codeElements.map((code, i) => {
        const angle = (i / codeElements.length) * Math.PI * 2;
        const radius = 2.5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        return (
          <mesh key={i} position={[x, 0, z]}>
            <Box args={[0.2, 0.15, 0.05]} />
            <meshStandardMaterial 
              color="#4ecdc4" 
              transparent 
              opacity={0.6}
              emissive="#4ecdc4"
              emissiveIntensity={0.3}
            />
            <Text
              position={[0, 0, 0.03]}
              fontSize={0.08}
              color="white"
              anchorX="center"
              anchorY="middle"
              font="/fonts/JetBrainsMono-Regular.woff"
            >
              {code}
            </Text>
          </mesh>
        );
      })}
    </group>
  );
}

// Main 3D Scene
function Logo3DScene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={1.2} color="#00d4ff" />
      <pointLight position={[-3, -3, -3]} intensity={0.8} color="#ff6b6b" />
      <pointLight position={[0, 5, 0]} intensity={0.6} color="#4ecdc4" />
      
      {/* Main 3D Logo */}
      <Logo3DIcon position={[0, 0, 0]} color="#00d4ff" />
      
      {/* Logo Text */}
      <Logo3DText text="7EKMA" position={[-1.2, 0, 0]} color="#00d4ff" />
      <Logo3DText text="WARE" position={[1.2, 0, 0]} color="#4ecdc4" />
      
      {/* Floating Code Elements */}
      <FloatingCodeElements />
    </>
  );
}

// Main Component
const Animated3DLogo = () => {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <Logo3DScene />
      </Canvas>
    </div>
  );
};

export default Animated3DLogo;
