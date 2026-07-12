import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function Cube({ position, size, speed, color }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += speed * 0.01;
      meshRef.current.rotation.y += speed * 0.015;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.3;
    }
  });
  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} transparent opacity={0.6} wireframe />
    </mesh>
  );
}

export default function FloatingCubes() {
  return (
    <group>
      <Cube position={[-3, 1, -3]} size={0.4} speed={1} color="#4ade80" />
      <Cube position={[-2.5, -1.5, -2]} size={0.3} speed={1.5} color="#00bfff" />
      <Cube position={[3.5, 1.5, -4]} size={0.35} speed={0.8} color="#4ade80" />
      <Cube position={[-4, 0.5, -5]} size={0.25} speed={1.2} color="#22c55e" />
      <Cube position={[4, -1, -3]} size={0.3} speed={1.8} color="#00bfff" />
      <Cube position={[1, 2, -4]} size={0.2} speed={2} color="#4ade80" />
    </group>
  );
}