"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export const HeroCanvas3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability for SSR / JSDOM test runner safety
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) return;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      // Fallback silently if WebGL is not supported (e.g. in JSDOM tests)
      return;
    }

    if (!renderer) return;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 8.5);

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 2. Lighting setup (Cyber Neon)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x00f0ff, 4, 20);
    cyanLight.position.set(4, 4, 4);
    scene.add(cyanLight);

    const emeraldLight = new THREE.PointLight(0x00ff9d, 3, 20);
    emeraldLight.position.set(-4, -3, 3);
    scene.add(emeraldLight);

    const pinkLight = new THREE.PointLight(0xff2a6d, 2.5, 15);
    pinkLight.position.set(0, -4, -2);
    scene.add(pinkLight);

    // 3. Main 3D Object Group (Floating 3D Phone & Tech Core)
    const phoneGroup = new THREE.Group();

    // Phone Frame (Rounded Box look)
    const phoneWidth = 2.4;
    const phoneHeight = 4.8;
    const phoneDepth = 0.22;
    const frameGeo = new THREE.BoxGeometry(phoneWidth, phoneHeight, phoneDepth);
    const frameMat = new THREE.MeshPhysicalMaterial({
      color: 0x121826,
      metalness: 0.85,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });
    const phoneFrame = new THREE.Mesh(frameGeo, frameMat);
    phoneGroup.add(phoneFrame);

    // Screen (Emissive Glass UI look)
    const screenGeo = new THREE.PlaneGeometry(phoneWidth - 0.16, phoneHeight - 0.2);
    
    // Dynamic Canvas Texture for the phone screen
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 512;
    screenCanvas.height = 1024;
    const ctx = screenCanvas.getContext("2d");

    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 512, 1024);
      grad.addColorStop(0, "#0b0f19");
      grad.addColorStop(0.5, "#131b2e");
      grad.addColorStop(1, "#070a10");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 1024);

      ctx.fillStyle = "rgba(0, 240, 255, 0.15)";
      ctx.beginPath();
      ctx.roundRect(40, 80, 432, 180, 24);
      ctx.fill();
      ctx.strokeStyle = "rgba(0, 240, 255, 0.4)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 38px sans-serif";
      ctx.fillText("Flutter Mobile App", 70, 140);
      ctx.fillStyle = "#00f0ff";
      ctx.font = "28px sans-serif";
      ctx.fillText("● Dart & Clean Arch", 70, 195);
      ctx.fillStyle = "#00ff9d";
      ctx.font = "bold 26px sans-serif";
      ctx.fillText("60 FPS Smooth UI", 70, 235);

      const cardColors = [
        { bg: "rgba(0, 255, 157, 0.1)", border: "#00ff9d", title: "Smart Automation", sub: "99.9% Uptime" },
        { bg: "rgba(255, 42, 109, 0.1)", border: "#ff2a6d", title: "Real-time Metrics", sub: "WebSocket Sync" },
        { bg: "rgba(0, 240, 255, 0.1)", border: "#00f0ff", title: "Cross Platform", sub: "iOS & Android" },
      ];

      cardColors.forEach((item, idx) => {
        const yPos = 300 + idx * 210;
        ctx.fillStyle = item.bg;
        ctx.beginPath();
        ctx.roundRect(40, yPos, 432, 170, 20);
        ctx.fill();
        ctx.strokeStyle = item.border;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = item.border;
        ctx.beginPath();
        ctx.arc(90, yPos + 85, 30, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 32px sans-serif";
        ctx.fillText(item.title, 145, yPos + 75);
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.font = "24px sans-serif";
        ctx.fillText(item.sub, 145, yPos + 115);
      });
    }

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.needsUpdate = true;

    const screenMat = new THREE.MeshBasicMaterial({
      map: screenTexture,
    });
    const phoneScreen = new THREE.Mesh(screenGeo, screenMat);
    phoneScreen.position.z = phoneDepth / 2 + 0.01;
    phoneGroup.add(phoneScreen);

    // Glowing Neon Edge Rim
    const rimGeo = new THREE.BoxGeometry(phoneWidth + 0.05, phoneHeight + 0.05, 0.02);
    const rimMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    phoneGroup.add(rim);

    // Floating Holographic Rings
    const ringGeo = new THREE.TorusGeometry(3.2, 0.015, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00ff9d,
      transparent: true,
      opacity: 0.4,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.8, 0.012, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.3 })
    );
    ring2.rotation.y = Math.PI / 4;
    scene.add(ring2);

    scene.add(phoneGroup);

    // 4. Particle Constellation
    const particleCount = 220;
    const particlesGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cyan = new THREE.Color(0x00f0ff);
    const emerald = new THREE.Color(0x00ff9d);
    const pink = new THREE.Color(0xff2a6d);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;

      const pick = Math.random();
      const col = pick > 0.6 ? cyan : pick > 0.3 ? emerald : pink;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlesMesh);

    // 5. Interaction & Animation Loop
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      mouseX = (x / rect.width) * 2;
      mouseY = -(y / rect.height) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      phoneGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.15;
      phoneGroup.rotation.y = targetX * 0.5 + Math.sin(elapsedTime * 0.5) * 0.1;
      phoneGroup.rotation.x = -targetY * 0.4 + Math.cos(elapsedTime * 0.5) * 0.08;

      ring1.rotation.z = elapsedTime * 0.2;
      ring1.rotation.x = Math.PI / 3 + targetY * 0.2;
      ring2.rotation.z = -elapsedTime * 0.15;

      particlesMesh.rotation.y = elapsedTime * 0.03;
      particlesMesh.rotation.x = elapsedTime * 0.015;

      if (renderer) {
        renderer.render(scene, camera);
      }
    };

    animate();

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (renderer && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[480px] sm:h-[550px] md:h-[620px] flex items-center justify-center">
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute h-[320px] w-[320px] sm:h-[400px] sm:w-[400px] rounded-full border border-primary/20 bg-primary/5 blur-[80px]" />
    </div>
  );
};
