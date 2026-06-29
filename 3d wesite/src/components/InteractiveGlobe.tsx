import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const InteractiveGlobe: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight || 500;

    // 1. Scene Setup
    const scene = new THREE.Scene();

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6.2;

    // 3. Renderer Setup with shadow map and alpha blending
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Group to hold all rotating components
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 4. Create Core Particle Globe
    const particleCount = 3500; // Increased particle density
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const radius = 2.0;

    const colorPrimary = new THREE.Color('#ff6a00');
    const colorSecondary = new THREE.Color('#ff9500');
    const colorAccent = new THREE.Color('#ffbe76');
    const colorBase = new THREE.Color('#222222');

    for (let i = 0; i < particleCount; i++) {
      const theta = THREE.MathUtils.randFloat(0, Math.PI * 2);
      const phi = Math.acos(THREE.MathUtils.randFloat(-1, 1));

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Hub nodes are clustered with bright glowing colors
      const isHub = Math.random() > 0.93;
      const c = isHub 
        ? (Math.random() > 0.6 ? colorPrimary : (Math.random() > 0.3 ? colorSecondary : colorAccent))
        : colorBase;
      
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Circular glowing point texture
    const createGlowingCircleTexture = () => {
      const size = 32;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.2, 'rgba(255, 120, 0, 0.9)');
        grad.addColorStop(0.5, 'rgba(255, 70, 0, 0.4)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const material = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      map: createGlowingCircleTexture(),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const globePoints = new THREE.Points(geometry, material);
    globeGroup.add(globePoints);

    // 5. Cinematic Atmosphere Grid Shell (Double layered outer wireframe)
    const shellGeom = new THREE.SphereGeometry(radius * 1.04, 30, 30);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0xff6a00,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
      blending: THREE.AdditiveBlending,
    });
    const globeShell = new THREE.Mesh(shellGeom, shellMat);
    globeGroup.add(globeShell);

    const atmosphereGlowGeom = new THREE.SphereGeometry(radius * 1.08, 16, 16);
    const atmosphereGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff9500,
      wireframe: true,
      transparent: true,
      opacity: 0.03,
      blending: THREE.AdditiveBlending,
    });
    const globeAtmosphere = new THREE.Mesh(atmosphereGlowGeom, atmosphereGlowMat);
    globeGroup.add(globeAtmosphere);

    // Multi-layered Volumetric Atmosphere Halo (Replicating Gcore's massive outline glow)
    const haloGroup = new THREE.Group();
    globeGroup.add(haloGroup);

    const haloLayers = [
      { scale: 1.05, opacity: 0.16, color: 0xff6a00 },
      { scale: 1.15, opacity: 0.08, color: 0xff8c00 },
      { scale: 1.25, opacity: 0.04, color: 0xffaa00 },
      { scale: 1.38, opacity: 0.015, color: 0xffc24a },
    ];

    haloLayers.forEach((layer) => {
      const haloGeom = new THREE.SphereGeometry(radius * layer.scale, 32, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color: layer.color,
        transparent: true,
        opacity: layer.opacity,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
      });
      const haloMesh = new THREE.Mesh(haloGeom, haloMat);
      haloGroup.add(haloMesh);
    });

    // 6. Connecting Bezier Transaction Arcs
    const curveGroup = new THREE.Group();
    globeGroup.add(curveGroup);

    const connections = 16; // Increased connections count
    const curvesList: THREE.QuadraticBezierCurve3[] = [];
    const transactionParticles: { 
      curve: THREE.QuadraticBezierCurve3; 
      progress: number; 
      mesh: THREE.Mesh;
      trailMesh: THREE.Mesh;
    }[] = [];

    const latLngToVector3 = (lat: number, lng: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.cos(theta)
      );
    };

    const hubs = [
      { lat: 40.7128, lng: -74.0060 }, // NY
      { lat: 51.5074, lng: -0.1278 },  // London
      { lat: 35.6762, lng: 139.6503 }, // Tokyo
      { lat: -33.8688, lng: 151.2093 },// Sydney
      { lat: 25.2048, lng: 55.2708 },  // Dubai
      { lat: 1.3521, lng: 103.8198 },  // Singapore
      { lat: -23.5505, lng: -46.6333 },// Sao Paulo
      { lat: 55.7558, lng: 37.6173 },  // Moscow
      { lat: 31.2304, lng: 121.4737 }, // Shanghai
    ];

    // Pulsing Coordinate Pins on Hub Cities
    const pulseNodesGroup = new THREE.Group();
    globeGroup.add(pulseNodesGroup);

    const pulseNodes: { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial }[] = [];

    hubs.forEach((hub) => {
      const pinGeom = new THREE.SphereGeometry(0.024, 12, 12);
      const pinMat = new THREE.MeshBasicMaterial({
        color: 0xffaa00,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
      });
      const pinMesh = new THREE.Mesh(pinGeom, pinMat);

      // Position on globe surface
      const pos = latLngToVector3(hub.lat, hub.lng, radius);
      pinMesh.position.copy(pos);

      pulseNodesGroup.add(pinMesh);
      pulseNodes.push({ mesh: pinMesh, material: pinMat });
    });

    for (let i = 0; i < connections; i++) {
      const from = hubs[Math.floor(Math.random() * hubs.length)];
      let to = hubs[Math.floor(Math.random() * hubs.length)];
      while (to === from) {
        to = hubs[Math.floor(Math.random() * hubs.length)];
      }

      const p1 = latLngToVector3(from.lat, from.lng, radius);
      const p2 = latLngToVector3(to.lat, to.lng, radius);

      const midPoint = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      const dist = p1.distanceTo(p2);
      midPoint.normalize().multiplyScalar(radius + dist * 0.35); // Curved arc projection

      const curve = new THREE.QuadraticBezierCurve3(p1, midPoint, p2);
      curvesList.push(curve);

      // Arc curve visual line
      const points = curve.getPoints(40);
      const lineGeom = new THREE.BufferGeometry().setFromPoints(points);
      const lineMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0xff6a00 : 0xff9500,
        transparent: true,
        opacity: 0.22, // Brighter curve lines
        blending: THREE.AdditiveBlending,
      });
      const line = new THREE.Line(lineGeom, lineMat);
      curveGroup.add(line);

      // Active transaction points (Main leading particle + secondary trailing glow)
      const particleGeom = new THREE.SphereGeometry(0.024, 8, 8);
      const particleMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 1.0,
        blending: THREE.AdditiveBlending,
      });
      const pMesh = new THREE.Mesh(particleGeom, particleMat);
      curveGroup.add(pMesh);

      const trailGeom = new THREE.SphereGeometry(0.018, 8, 8);
      const trailMat = new THREE.MeshBasicMaterial({
        color: 0xff6a00,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
      });
      const tMesh = new THREE.Mesh(trailGeom, trailMat);
      curveGroup.add(tMesh);

      transactionParticles.push({
        curve,
        progress: Math.random(),
        mesh: pMesh,
        trailMesh: tMesh,
      });
    }

    // 7. Rotating Web3 Transaction Ring (Equator disc grid)
    const ringGeom = new THREE.RingGeometry(radius + 0.35, radius + 0.38, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff6a00,
      side: THREE.DoubleSide,
      wireframe: true,
      transparent: true,
      opacity: 0.05,
      blending: THREE.AdditiveBlending,
    });
    const transRing = new THREE.Mesh(ringGeom, ringMat);
    transRing.rotation.x = Math.PI / 2;
    globeGroup.add(transRing);

    // 8. Orbiting Floating Crypto Node Symbols
    const orbitGroup = new THREE.Group();
    globeGroup.add(orbitGroup);

    const orbitCount = 10;
    const orbiters: THREE.Mesh[] = [];
    const orbitSpeeds: number[] = [];

    for (let i = 0; i < orbitCount; i++) {
      const oGeom = new THREE.OctahedronGeometry(0.055, 0); // Faceted octahedrons
      const oMat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xff6a00 : (i % 3 === 1 ? 0xffbe76 : 0xffffff),
        wireframe: true,
        transparent: true,
        opacity: 0.7,
      });
      const mesh = new THREE.Mesh(oGeom, oMat);
      
      const angle = (i / orbitCount) * Math.PI * 2;
      const heightOffset = THREE.MathUtils.randFloat(-0.6, 0.6);
      const dist = radius + 0.6 + Math.random() * 0.2;
      
      mesh.position.x = Math.cos(angle) * dist;
      mesh.position.z = Math.sin(angle) * dist;
      mesh.position.y = heightOffset;

      orbitGroup.add(mesh);
      orbiters.push(mesh);
      orbitSpeeds.push(THREE.MathUtils.randFloat(0.003, 0.008));
    }

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.15);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0xff6a00, 2.5, 12);
    keyLight.position.set(6, 4, 6);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xff9500, 1.5, 10);
    fillLight.position.set(-6, -4, -6);
    scene.add(fillLight);

    // Mouse Movement Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      targetX = x * 0.0008;
      targetY = y * 0.0008;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!canvasRef.current || !containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight || 500;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    // 9. Animation timeline loop
    let animId = 0;
    const renderLoop = () => {
      // Rotation tracks
      globePoints.rotation.y += 0.0008;
      globeShell.rotation.y += 0.0015;
      globeAtmosphere.rotation.y -= 0.0005;
      haloGroup.rotation.y += 0.0006;
      transRing.rotation.z -= 0.0003;
      curveGroup.rotation.y += 0.0008;
      orbitGroup.rotation.y -= 0.0004;

      // Animate orbiters individually
      orbiters.forEach((o, index) => {
        o.rotation.x += 0.01;
        o.rotation.y += 0.015;
        // Subtle vertical floating bob
        o.position.y += Math.sin(Date.now() * 0.0015 + index) * 0.0015;
      });

      // Animate active transaction paths and their trails
      transactionParticles.forEach((particle) => {
        particle.progress += 0.0035;
        if (particle.progress > 1) {
          particle.progress = 0;
        }

        // Leader position
        const pos = particle.curve.getPointAt(particle.progress);
        particle.mesh.position.copy(pos);

        // Trail position (slight lag behind progress)
        const trailProgress = Math.max(0, particle.progress - 0.025);
        const trailPos = particle.curve.getPointAt(trailProgress);
        particle.trailMesh.position.copy(trailPos);
      });

      // Pulse coordinate node pins
      const pulseFactor = 1 + Math.sin(Date.now() * 0.005) * 0.35;
      pulseNodes.forEach((node) => {
        node.mesh.scale.set(pulseFactor, pulseFactor, pulseFactor);
        node.material.opacity = Math.max(0.2, 0.9 - (pulseFactor - 1) * 25);
      });

      // Parallax easing
      mouseX += (targetX - mouseX) * 0.035;
      mouseY += (targetY - mouseY) * 0.05;
      globeGroup.rotation.y = mouseX;
      globeGroup.rotation.x = mouseY;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    // Cleanups
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      shellGeom.dispose();
      shellMat.dispose();
      atmosphereGlowGeom.dispose();
      atmosphereGlowMat.dispose();
      ringGeom.dispose();
      ringMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] md:min-h-[500px] relative flex items-center justify-center">
      <canvas ref={canvasRef} className="max-w-full block aspect-square md:aspect-video z-10" />
      {/* Volumetric ambient background glow behind globe */}
      <div className="absolute w-[260px] h-[260px] md:w-[350px] md:h-[350px] bg-primaryorange/10 rounded-full filter blur-[90px] -z-10 animate-pulse-slow"></div>
    </div>
  );
};

export default InteractiveGlobe;
