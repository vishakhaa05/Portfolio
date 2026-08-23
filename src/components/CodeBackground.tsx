import { useEffect, useRef } from "react";
import * as THREE from "three";

const CodeBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Glowing stardust particles
    const glowGeometry = new THREE.BufferGeometry();
    const glowCount = 250; // Increased count for a denser, more aesthetic stardust field
    const glowPositions = new Float32Array(glowCount * 3);
    for (let i = 0; i < glowCount * 3; i += 3) {
      glowPositions[i] = (Math.random() - 0.5) * 45;
      glowPositions[i + 1] = (Math.random() - 0.5) * 45;
      glowPositions[i + 2] = (Math.random() - 0.5) * 20 - 5;
    }
    glowGeometry.setAttribute("position", new THREE.BufferAttribute(glowPositions, 3));
    
    // Shader-like points material
    const glowMaterial = new THREE.PointsMaterial({
      color: 0x7c5cfc,
      size: 0.12,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const glowPoints = new THREE.Points(glowGeometry, glowMaterial);
    scene.add(glowPoints);

    camera.position.z = 10;

    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Rotate stardust slowly
      glowPoints.rotation.y += 0.0004;
      glowPoints.rotation.x += 0.0002;

      // Parallax effect based on cursor
      camera.position.x += (mouseX * 0.7 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 0.7 - camera.position.y) * 0.02;

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (containerRef.current?.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default CodeBackground;
//"</>", "{}", "[]", "01", "JS", "=>", "&&", "||", "//", "##"