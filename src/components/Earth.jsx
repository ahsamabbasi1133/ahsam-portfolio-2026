import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

export default function Earth() {
  const meshRef = useRef();

  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#0a1628";
    ctx.fillRect(0, 0, 1024, 512);

    ctx.fillStyle = "#0d3320";
    const continents = [
      [200, 100, 120, 80], [350, 150, 100, 120], [500, 80, 80, 60],
      [600, 200, 150, 100], [750, 120, 100, 80], [150, 250, 90, 70],
      [800, 300, 80, 60], [400, 300, 60, 50],
    ];
    continents.forEach(([x, y, w, h]) => {
      ctx.beginPath();
      ctx.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.strokeStyle = "rgba(74, 222, 128, 0.08)";
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 1024; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    }
    for (let j = 0; j < 512; j += 64) {
      ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(1024, j); ctx.stroke();
    }

    ctx.fillStyle = "#4ade80";
    const cities = [
      [280, 140], [400, 180], [650, 240], [780, 150], [190, 270],
      [830, 320], [430, 310], [550, 130], [350, 200], [700, 280],
    ];
    cities.forEach(([x, y]) => {
      ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
      const grd = ctx.createRadialGradient(x, y, 0, x, y, 8);
      grd.addColorStop(0, "rgba(74, 222, 128, 0.4)");
      grd.addColorStop(1, "rgba(74, 222, 128, 0)");
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#4ade80";
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.1;
  });

  return (
    <mesh ref={meshRef} position={[2.2, -0.5, -2]}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial map={texture} emissiveMap={texture} emissive="#4ade80" emissiveIntensity={0.15} roughness={0.8} metalness={0.1} />
    </mesh>
  );
}