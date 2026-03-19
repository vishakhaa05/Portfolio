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

    // Create falling code symbols
    const symbols = ["✨" ,"🍃"];
    const particleCount = 60;
    const particles: { mesh: THREE.Object3D; speed: number; rotSpeed: number }[] = [];

    const createTextTexture = (text: string) => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "transparent";
      ctx.fillRect(0, 0, 64, 64);
      ctx.font = "bold 24px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = `rgba(250, 204, 21, ${0.15 + Math.random() * 0.25})`;
      ctx.fillText(text, 32, 32);
      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    for (let i = 0; i < particleCount; i++) {
      const symbol = symbols[Math.floor(Math.random() * symbols.length)];
      const texture = createTextTexture(symbol);
      const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
      const sprite = new THREE.Sprite(material);
      sprite.position.set(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 15 - 5
      );
      sprite.scale.set(1.2, 1.2, 1);
      scene.add(sprite);
      particles.push({
        mesh: sprite,
        speed: 0.005 + Math.random() * 0.015,
        rotSpeed: (Math.random() - 0.5) * 0.01,
      });
    }

    // Glowing particles
    const glowGeometry = new THREE.BufferGeometry();
    const glowCount = 100;
    const glowPositions = new Float32Array(glowCount * 3);
    for (let i = 0; i < glowCount * 3; i += 3) {
      glowPositions[i] = (Math.random() - 0.5) * 40;
      glowPositions[i + 1] = (Math.random() - 0.5) * 40;
      glowPositions[i + 2] = (Math.random() - 0.5) * 20 - 5;
    }
    glowGeometry.setAttribute("position", new THREE.BufferAttribute(glowPositions, 3));
    const glowMaterial = new THREE.PointsMaterial({
      color: 0xfacc15,
      size: 0.08,
      transparent: true,
      opacity: 0.4,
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

      particles.forEach((p) => {
        p.mesh.position.y -= p.speed;
        p.mesh.position.x += p.rotSpeed;
        if (p.mesh.position.y < -15) {
          p.mesh.position.y = 15;
          p.mesh.position.x = (Math.random() - 0.5) * 30;
        }
      });

      glowPoints.rotation.y += 0.0003;
      glowPoints.rotation.x += 0.0001;

      // Parallax
      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.02;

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