"use client";
import { OurProcessData } from "@/data/CommanData";
import { OrbitControls } from "@react-three/drei";
import { Canvas, useLoader } from "@react-three/fiber";
import { useScroll, useSpring, useTransform } from "framer-motion";
import { motion } from "framer-motion-3d";
import { useEffect, useRef, useState } from "react";
import { TextureLoader } from "three/src/loaders/TextureLoader";

export default function CubeSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const smoothProgress = useSpring(progress, { damping: 100 });

  useEffect(() => {
    const updateIndex = () => {
      const currentIndex = Math.floor(smoothProgress.get()) % 6;
      setActiveIndex(currentIndex);
    };

    const unsubscribe = smoothProgress.on("change", updateIndex);

    return () => unsubscribe();
  }, [smoothProgress]);

  return (
    <div ref={container} className="h-[300vh] max-w-7xl mx-auto">
      <div className="sticky top-0 h-[100vh]">
        {/* 3D Canvas */}
        <Canvas className="absolute inset-0 z-0">
          <OrbitControls enableZoom={false} enablePan={false} />
          <ambientLight intensity={3} />
          <directionalLight position={[2, 1, 1]} />
          <Cube progress={smoothProgress} />
        </Canvas>

        {OurProcessData.map((step, index) => {
          const isEven = index % 2 === 0;
          const isVisible = index === Math.floor(smoothProgress.get()) % 6;

          return (
            isVisible && (
              <div
                key={index}
                className={`space-y-8 absolute bottom-1/4 w-4/5 md:w-3/5 z-10 ${
                  isEven ? "left-10 text-left" : "right-10 text-right"
                } text-white`}
              >
                <div className="heading-dark">{step.title}</div>
                <div className="text-500 space-y-2">
                  {step.description.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
                <div className="heading-white font-outline">{step.number}</div>
              </div>
            )
          );
        })}
      </div>
    </div>
  );
}

function Cube({ progress }) {
  const [cubeSize, setCubeSize] = useState<[number, number, number]>([3, 3, 3]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCubeSize([1.8, 1.8, 1.8]);
      } else {
        setCubeSize([3, 3, 3]);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const mesh = useRef(null);

  const textures = useLoader(
    TextureLoader,
    OurProcessData.slice(0, 6).map((item) => item.image?.src)
  );

  return (
    <motion.mesh ref={mesh} rotation-y={progress} rotation-x={progress}>
      <boxGeometry args={cubeSize} />
      {textures.map((texture, index) => (
        <meshStandardMaterial
          key={index}
          map={texture}
          attach={`material-${index}`}
        />
      ))}
    </motion.mesh>
  );
}
