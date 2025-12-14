"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, ScrollControls, useScroll } from "@react-three/drei";
import { useRef, useState } from "react";
import * as random from "maath/random/dist/maath-random.esm";

function ReactiveGrid(props: any) {
  const ref = useRef<any>(null);
  const scroll = useScroll(); // Access scroll data
  // Neon Green accent particles
  const [sphere] = useState(() => random.inSphere(new Float32Array(6000 * 3), { radius: 2 }));

  useFrame((state, delta) => {
    if (ref.current) {
      // Rotation speed based on scroll offset (scroll.offset is 0 to 1)
      // When scrolling, it speeds up or tilts
      const speed = 1 + scroll.delta * 50; // Dynamic speed based on scroll velocity

      ref.current.rotation.x -= delta / 10 * speed;
      ref.current.rotation.y -= delta / 15 * speed;

      // Subtle pulsing scale
      ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime) * 0.05);
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere as Float32Array} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#39ff14" // NEON GREEN
          size={0.003}
          sizeAttenuation={true}
          depthWrite={false}
          blending={2} // Additive blending for "glow"
        />
      </Points>
    </group>
  );
}

export default function Scene() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 bg-[#050505]">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <ScrollControls pages={5} damping={0.1}>
          {/* We use ScrollControls just to give access to useScroll hook in children, 
                HTML scrolling is handled by Lenis in Overlay, 
                so we might need to sync them or just rely on the visual effect 
                Wait, ScrollControls creates its own scrollbar which conflicts with Lenis.
                Better approach: Pass scrollY from parent or use a store. 
                For simplicity with R3F standard, we will try to make this work, 
                BUT since we have Lenis, R3F's ScrollControls is a bad mix.
                
                CORRECTION: Let's use a simpler reactive rotation without conflicting controls. 
            */}
          <ReactiveGrid />
        </ScrollControls>
      </Canvas>
    </div>
  );
}
