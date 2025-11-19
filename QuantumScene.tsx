
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Line, Box, Octahedron, Environment, Stars } from '@react-three/drei';
import * as THREE from 'three';

interface NodeProps {
  position: [number, number, number];
  color: string;
  scale?: number;
}

const Node: React.FC<NodeProps> = ({ position, color, scale = 1 }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.position.y = position[1] + Math.sin(t + position[0]) * 0.1;
      ref.current.rotation.y = t * 0.2;
    }
  });

  return (
    <group position={position}>
        <Sphere ref={ref} args={[0.4, 16, 16]} scale={scale}>
            <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.2}
                roughness={0.1}
                metalness={0.8}
            />
        </Sphere>
        <Sphere args={[0.5, 16, 16]} scale={scale}>
             <meshBasicMaterial color={color} transparent opacity={0.1} wireframe />
        </Sphere>
    </group>
  );
};

interface ConnectionLineProps {
  start: [number, number, number];
  end: [number, number, number];
}

const ConnectionLine: React.FC<ConnectionLineProps> = ({ start, end }) => {
    return (
        <Line points={[start, end]} color="#D1D5DB" lineWidth={1} transparent opacity={0.3} />
    )
}

const Network = () => {
    const nodes = useMemo(() => {
        return [
            { pos: [0, 0, 0] as [number, number, number], color: "#F05033", scale: 1.5 }, // Root
            { pos: [-2, 1.5, -1] as [number, number, number], color: "#333", scale: 0.8 },
            { pos: [2.5, -1, -1.5] as [number, number, number], color: "#333", scale: 0.8 },
            { pos: [-1.5, -2, 1] as [number, number, number], color: "#333", scale: 0.6 },
            { pos: [1.5, 2, 0.5] as [number, number, number], color: "#333", scale: 0.7 },
            { pos: [3, 0.5, 1] as [number, number, number], color: "#888", scale: 0.5 },
            { pos: [-3, -0.5, -2] as [number, number, number], color: "#888", scale: 0.5 },
        ]
    }, []);

    return (
        <group>
            {nodes.map((node, i) => (
                <Node key={i} position={node.pos} color={node.color} scale={node.scale} />
            ))}
            {/* Connections from Root */}
            {nodes.slice(1).map((node, i) => (
                <ConnectionLine key={`link-${i}`} start={[0,0,0]} end={node.pos} />
            ))}
            {/* Extra connections */}
            <ConnectionLine start={nodes[1].pos} end={nodes[6].pos} />
            <ConnectionLine start={nodes[2].pos} end={nodes[5].pos} />
        </group>
    )
}

export const NetworkScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
           <Network />
        </Float>
        <Environment preset="city" />
        <Stars radius={100} depth={50} count={500} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
};

const IPAssetObject = () => {
  const boxRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);

  useFrame((state) => {
      const t = state.clock.getElapsedTime();
      if (boxRef.current) {
          boxRef.current.rotation.x = t * 0.3;
          boxRef.current.rotation.y = t * 0.5;
      }
      if (ringRef.current) {
          ringRef.current.rotation.z = -t * 0.2;
          ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t) * 0.2;
      }
  });

  return (
    <>
      {/* Central Cube representing the IP Asset */}
      <Box ref={boxRef} args={[1.5, 1.5, 1.5]}>
          <meshPhysicalMaterial 
           color="#111" 
           roughness={0.1} 
           metalness={0.8} 
           clearcoat={1}
           transmission={0.2}
           thickness={1}
          />
          <Line points={[[-0.76, -0.76, 0.76], [0.76, -0.76, 0.76], [0.76, 0.76, 0.76], [-0.76, 0.76, 0.76], [-0.76, -0.76, 0.76]]} color="#F05033" lineWidth={2} />
      </Box>
      
      {/* Orbiting Ring */}
      <group ref={ringRef}>
           <Octahedron args={[2.5, 0]} rotation={[0,0,0]} scale={[1, 0.05, 1]}>
                <meshBasicMaterial color="#F05033" wireframe transparent opacity={0.3} />
           </Octahedron>
      </group>

      {/* Floating Particles */}
      <Sphere args={[0.1]} position={[2, 1, 0]}>
          <meshStandardMaterial color="#F05033" emissive="#F05033" />
      </Sphere>
      <Sphere args={[0.1]} position={[-2, -1, 1]}>
          <meshStandardMaterial color="#333" />
      </Sphere>
    </>
  );
};

export const IPAssetScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1} />
        <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={2} color="#F05033" />
        <Environment preset="studio" />
        
        <Float rotationIntensity={0.4} floatIntensity={0.5} speed={2}>
           <IPAssetObject />
        </Float>
      </Canvas>
    </div>
  );
}
