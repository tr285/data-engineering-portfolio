"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { samplePortraitImage } from "./portraitSampler";
import { atomFragmentShader, atomVertexShader } from "./atomShaders";

interface AtomPortraitAnimationProps {
  imageSrc?: string;
  className?: string;
}

const STAGE_LABELS = [
  "01 · Floating Atoms",
  "02 · Magnetic Attraction",
  "03 · Face Reconstruction",
  "04 · Portrait Reveal",
  "05 · Particle Explosion",
];

function createOrbitRing(radiusX: number, radiusY: number, color: number, opacity: number) {
  const segments = 96;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(t) * radiusX, Math.sin(t) * radiusY, 0));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
  return new THREE.LineLoop(geo, mat);
}

export function AtomPortraitAnimation({
  imageSrc = "/images/tukaram-portrait.jpg",
  className = "",
}: AtomPortraitAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [stageIdx, setStageIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
      setFallback(true);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let inView = true;

    let renderer: THREE.WebGLRenderer | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    const rings: THREE.LineLoop[] = [];

    const init = async () => {
      try {
        const isMobile = window.innerWidth < 640;
        const isTablet = window.innerWidth < 1024;
        const gridSize = isMobile ? 96 : isTablet ? 128 : 168;
        const baseSize = isMobile ? 11.5 : isTablet ? 10.0 : 9.2;

        const sampled = await samplePortraitImage(imageSrc, gridSize);
        if (disposed || !container) return;

        const width = container.clientWidth || 440;
        const height = container.clientHeight || 480;

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);

        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 30);
        camera.position.set(0, 0, 5.2);

        geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(sampled.targetPositions, 3));
        geometry.setAttribute("aAtomPos", new THREE.BufferAttribute(sampled.atomPositions, 3));
        geometry.setAttribute("aColor", new THREE.BufferAttribute(sampled.colors, 3));
        geometry.setAttribute("aEnergyColor", new THREE.BufferAttribute(sampled.energyColors, 3));
        geometry.setAttribute("aRandom", new THREE.BufferAttribute(sampled.randoms, 4));
        geometry.setAttribute("aEdge", new THREE.BufferAttribute(sampled.edges, 1));

        const uniforms = {
          uTime: { value: 0 },
          uGather: { value: 0 },
          uForm: { value: 0 },
          uExplode: { value: 0 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
          uBaseSize: { value: baseSize },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uMouseActive: { value: 0 },
        };

        material = new THREE.ShaderMaterial({
          vertexShader: atomVertexShader,
          fragmentShader: atomFragmentShader,
          uniforms,
          transparent: true,
          depthWrite: false,
          blending: THREE.NormalBlending,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        // Atomic orbit rings around the portrait
        const ring1 = createOrbitRing(1.95, 0.72, 0x38bdf8, 0.35);
        ring1.rotation.set(0.55, 0.25, 0.42);
        const ring2 = createOrbitRing(2.05, 0.78, 0x8b5cf6, 0.3);
        ring2.rotation.set(-0.48, 0.35, -0.58);
        const ring3 = createOrbitRing(1.85, 0.65, 0x0ea5e9, 0.22);
        ring3.rotation.set(0.15, -0.6, 1.15);

        rings.push(ring1, ring2, ring3);
        rings.forEach((r) => scene.add(r));

        // GSAP Infinite Loop Timeline across all 6 stages
        const tl = gsap.timeline({ repeat: -1 });
        timelineRef.current = tl;

        // Stage 1: Floating Atoms (2.2s)
        tl.call(() => setStageIdx(0))
          .set(uniforms.uGather, { value: 0 })
          .set(uniforms.uForm, { value: 0 })
          .set(uniforms.uExplode, { value: 0 })
          .to({}, { duration: 2.2 })
          // Stage 2: Magnetic Attraction (2.4s)
          .call(() => setStageIdx(1))
          .to(uniforms.uGather, { value: 1, duration: 2.4, ease: "power2.inOut" })
          // Stage 3: Face Reconstruction (2.6s)
          .call(() => setStageIdx(2))
          .to(uniforms.uForm, { value: 1, duration: 2.6, ease: "power3.inOut" }, "-=0.5")
          // Stage 4: Full Portrait Reveal Hold (4.0s)
          .call(() => setStageIdx(3))
          .to({}, { duration: 4.0 })
          // Stage 5: Particle Explosion & Return to Floating Atoms (2.6s)
          .call(() => setStageIdx(4))
          .to(uniforms.uExplode, { value: 1, duration: 2.6, ease: "power2.inOut" });

        // Mouse & touch interaction
        const targetMouse = { x: 0, y: 0, active: 0 };
        const onPointerMove = (e: PointerEvent) => {
          const rect = container.getBoundingClientRect();
          targetMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          targetMouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
          targetMouse.active = 1;
        };
        const onPointerLeave = () => {
          targetMouse.active = 0;
        };

        container.addEventListener("pointermove", onPointerMove);
        container.addEventListener("pointerleave", onPointerLeave);

        // Resize handling
        const ro = new ResizeObserver(() => {
          if (!renderer || !container) return;
          const w = container.clientWidth;
          const h = container.clientHeight;
          if (!w || !h) return;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        });
        ro.observe(container);

        // Viewport visibility pause
        const io = new IntersectionObserver(
          (entries) => {
            inView = entries[0]?.isIntersecting ?? true;
            if (!inView) tl.pause();
            else if (!paused) tl.resume();
          },
          { threshold: 0.1 }
        );
        io.observe(container);

        const clock = new THREE.Clock();
        const renderLoop = () => {
          if (disposed) return;
          rafId = requestAnimationFrame(renderLoop);
          if (!inView) return;

          const dt = clock.getDelta();
          uniforms.uTime.value += dt;

          // Smooth pointer + camera parallax
          uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.08;
          uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.08;
          uniforms.uMouseActive.value += (targetMouse.active - uniforms.uMouseActive.value) * 0.08;

          const scrollOffset = Math.min(window.scrollY / 600, 1) * 0.25;
          camera.position.x += (uniforms.uMouse.value.x * 0.28 - camera.position.x) * 0.05;
          camera.position.y += (uniforms.uMouse.value.y * 0.2 - scrollOffset - camera.position.y) * 0.05;
          camera.lookAt(0, 0, 0);

          // Rotate atomic orbit rings
          ring1.rotation.z += dt * 0.35;
          ring2.rotation.z -= dt * 0.28;
          ring3.rotation.y += dt * 0.24;

          const revealBoost = 0.2 + uniforms.uForm.value * (1 - uniforms.uExplode.value) * 0.35;
          rings.forEach((r) => {
            (r.material as THREE.LineBasicMaterial).opacity = revealBoost;
          });

          renderer?.render(scene, camera);
        };
        renderLoop();

        return () => {
          container.removeEventListener("pointermove", onPointerMove);
          container.removeEventListener("pointerleave", onPointerLeave);
          ro.disconnect();
          io.disconnect();
        };
      } catch {
        if (!disposed) setFallback(true);
        return undefined;
      }
    };

    let cleanupEvents: (() => void) | undefined;
    init().then((fn) => {
      cleanupEvents = fn;
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      cleanupEvents?.();
      timelineRef.current?.kill();
      rings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });
      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageSrc]);

  const togglePause = () => {
    const tl = timelineRef.current;
    if (!tl) return;
    if (paused) {
      tl.resume();
      setPaused(false);
    } else {
      tl.pause();
      setPaused(true);
    }
  };

  const replay = () => {
    const tl = timelineRef.current;
    if (!tl) return;
    setPaused(false);
    tl.restart();
  };

  return (
    <div
      className={`card relative overflow-hidden border-line-strong bg-[#060911] ${className}`}
      aria-label="Interactive 3D Atom-to-Portrait Particle Animation of Tukaram Gore"
    >
      {/* Subtle radial cyan/violet backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(56,189,248,0.14), rgba(139,92,246,0.08) 45%, transparent 75%)",
        }}
      />

      {fallback ? (
        <div className="relative flex h-[380px] items-center justify-center p-6 sm:h-[440px]">
          <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-accent/50 shadow-[0_0_40px_rgba(56,189,248,0.22)] sm:h-72 sm:w-72">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt="Tukaram Gore — Data Engineer portrait"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="absolute bottom-4 left-4 rounded-full border border-line bg-bg-2/80 px-3 py-1 font-mono text-[11px] text-muted">
            {reducedMotion ? "Reduced motion mode" : "Portrait view"}
          </span>
        </div>
      ) : (
        <>
          <div
            ref={containerRef}
            className="relative h-[380px] w-full cursor-crosshair sm:h-[440px]"
          />

          {/* Compact HUD Controls */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
            <span className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-bg/80 px-3 py-1 font-mono text-[11px] text-accent backdrop-blur-md">
              <Sparkles size={11} className="text-violet" />
              {STAGE_LABELS[stageIdx]}
            </span>

            <div className="pointer-events-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={togglePause}
                aria-label={paused ? "Play animation" : "Pause animation"}
                title={paused ? "Play" : "Pause"}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line-strong bg-bg/80 text-muted backdrop-blur-md transition hover:border-accent/50 hover:text-fg"
              >
                {paused ? <Play size={12} /> : <Pause size={12} />}
              </button>
              <button
                type="button"
                onClick={replay}
                aria-label="Replay animation"
                title="Replay"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line-strong bg-bg/80 text-muted backdrop-blur-md transition hover:border-accent/50 hover:text-fg"
              >
                <RotateCcw size={12} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
