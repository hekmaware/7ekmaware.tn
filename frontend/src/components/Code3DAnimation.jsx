import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Box, Sphere, Torus, Octahedron } from '@react-three/drei';
import * as THREE from 'three';

// Floating Code Blocks Component
function FloatingCodeBlock({ position, code, color = '#00d4ff' }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.x += 0.005;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2;
    }
  });

  return (
    <group ref={meshRef} position={position}>
      <Box args={[2, 1.5, 0.2]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color={color} 
          transparent 
          opacity={0.8}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </Box>
      <Text
        position={[0, 0, 0.11]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/JetBrainsMono-Regular.woff"
      >
        {code}
      </Text>
    </group>
  );
}

// Rotating Tech Icons
function TechIcon({ position, type, color = '#00d4ff' }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
      meshRef.current.rotation.x += 0.01;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.3;
    }
  });

  const geometry = useMemo(() => {
    switch (type) {
      case 'sphere': return <Sphere args={[0.3, 16, 16]} />;
      case 'torus': return <Torus args={[0.3, 0.1, 8, 16]} />;
      case 'octahedron': return <Octahedron args={[0.3]} />;
      default: return <Box args={[0.4, 0.4, 0.4]} />;
    }
  }, [type]);

  return (
    <group ref={meshRef} position={position}>
      <mesh>
        {geometry}
        <meshStandardMaterial 
          color={color} 
          transparent 
          opacity={0.7}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

// Particle System
function Particles({ count = 100 }) {
  const points = useRef();
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y += 0.001;
      points.current.rotation.x += 0.0005;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.02} 
        color="#00d4ff" 
        transparent 
        opacity={0.6}
        sizeAttenuation={true}
      />
    </points>
  );
}

// Main 3D Scene
function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff6b6b" />
      
      <Particles count={150} />
      
      {/* Floating Code Blocks */}
      <FloatingCodeBlock 
        position={[-4, 2, -2]} 
        code="const app = () => {\n  return <div>Hello</div>\n}" 
        color="#00d4ff"
      />
      <FloatingCodeBlock 
        position={[4, -1, -3]} 
        code="def hello():\n    print('World')" 
        color="#ff6b6b"
      />
      <FloatingCodeBlock 
        position={[-2, -3, -1]} 
        code="function init() {\n  console.log('Start')\n}" 
        color="#4ecdc4"
      />
      <FloatingCodeBlock 
        position={[3, 3, -4]} 
        code="SELECT * FROM users\nWHERE active = true" 
        color="#45b7d1"
      />
      
      {/* Tech Icons */}
      <TechIcon position={[-6, 0, -5]} type="sphere" color="#00d4ff" />
      <TechIcon position={[6, 2, -6]} type="torus" color="#ff6b6b" />
      <TechIcon position={[0, -4, -7]} type="octahedron" color="#4ecdc4" />
      <TechIcon position={[-3, 4, -8]} type="box" color="#45b7d1" />
    </>
  );
}

// Main Component
const Code3DAnimation = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <Scene3D />
      </Canvas>
    </div>
  );
};

export default Code3DAnimation;
