"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide three.js background: a flowing field of glowing particles in the brand orange and blue.
 * It sits fixed behind every page and shows through the sections, which use a translucent veil.
 * Dark theme: glowing additive particles. Light theme: deeper brand tones, normally blended, so they read on paper.
 *
 * Kept cheap on purpose:
 * - three.js is loaded lazily after the page is idle, so it never blocks first paint
 * - all motion happens in the vertex shader; the CPU only updates one time uniform per frame
 * - pixel ratio is capped, particle count drops on small or low-power screens
 * - rendering pauses while the tab is hidden or the canvas is scrolled behind solid sections
 * - reduced motion and low-power phones get a single static frame
 */
export const WaveBackground = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const observeRef = useRef<() => void>(() => {});
  const pathname = usePathname();

  // Each page has its own dark sections, so watch the new ones after a route change.
  useEffect(() => {
    const id = requestAnimationFrame(() => observeRef.current());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      if (disposed) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.innerWidth < 768;
      const lowPower = small && (navigator.hardwareConcurrency ?? 8) <= 4;
      const animate = !reduced && !lowPower;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
      } catch {
        return; // No WebGL: the plain ink background stays.
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.25 : 1.5));
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.set(0, 3.2, 9);
      camera.lookAt(0, 0, 0);

      // A grid of points spread over a wide plane. The shader bends it into overlapping waves.
      const cols = small ? 110 : 220;
      const rows = small ? 50 : 90;
      const positions = new Float32Array(cols * rows * 3);
      let i = 0;
      for (let x = 0; x < cols; x++) {
        for (let z = 0; z < rows; z++) {
          positions[i++] = (x / (cols - 1) - 0.5) * 30;
          positions[i++] = 0;
          positions[i++] = (z / (rows - 1) - 0.5) * 14;
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const uniforms = {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uSize: { value: (small ? 2.8 : 3.4) * renderer.getPixelRatio() },
        uOrange: { value: new THREE.Color("#fe6b01") },
        uBlue: { value: new THREE.Color("#00d4ff") },
        uAlpha: { value: 1 },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          uniform float uTime;
          uniform float uScroll;
          uniform vec2 uPointer;
          uniform float uSize;
          varying float vMix;
          varying float vFade;
          void main() {
            vec3 p = position;
            float t = uTime * 0.35 + uScroll * 1.5;
            float w1 = sin(p.x * 0.35 + t) * 1.2;
            float w2 = sin(p.x * 0.18 - p.z * 0.45 + t * 1.3) * 0.7;
            float w3 = cos(p.z * 0.6 + p.x * 0.08 - t * 0.8) * 0.35;
            p.y = w1 + w2 + w3 + uPointer.y * 0.4;
            p.x += uPointer.x * 0.6;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = uSize * (7.0 / -mv.z);
            vMix = smoothstep(-12.0, 12.0, position.x + sin(t * 0.5) * 4.0);
            vFade = smoothstep(-7.0, -2.0, position.z) * (1.0 - smoothstep(4.0, 7.0, position.z))
                  * (1.0 - smoothstep(10.0, 15.0, abs(position.x)));
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uOrange;
          uniform vec3 uBlue;
          uniform float uAlpha;
          varying float vMix;
          varying float vFade;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float alpha = smoothstep(0.5, 0.0, d) * vFade * uAlpha;
            gl_FragColor = vec4(mix(uOrange, uBlue, vMix), alpha);
          }
        `,
      });

      const applyTheme = () => {
        const light = document.documentElement.dataset.theme === "light";
        uniforms.uOrange.value.set(light ? "#fd4d00" : "#fe6b01");
        uniforms.uBlue.value.set(light ? "#0096e6" : "#00d4ff");
        uniforms.uAlpha.value = light ? 0.55 : 1;
        material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
        material.needsUpdate = true;
      };
      applyTheme();
      const themeObserver = new MutationObserver(() => {
        applyTheme();
        render();
      });
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      const points = new THREE.Points(geometry, material);
      points.rotation.x = 0.12;
      scene.add(points);

      const resize = () => {
        const { innerWidth: w, innerHeight: h } = window;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w < 768 ? 12 : 9;
        camera.updateProjectionMatrix();
      };
      resize();

      const pointerTarget = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        pointerTarget.x = e.clientX / window.innerWidth - 0.5;
        pointerTarget.y = e.clientY / window.innerHeight - 0.5;
      };

      let frame = 0;
      let running = false;
      const clock = new THREE.Clock();
      const render = () => {
        uniforms.uTime.value = clock.getElapsedTime();
        uniforms.uScroll.value = window.scrollY / Math.max(1, document.body.scrollHeight);
        uniforms.uPointer.value.x += (pointerTarget.x - uniforms.uPointer.value.x) * 0.04;
        uniforms.uPointer.value.y += (pointerTarget.y - uniforms.uPointer.value.y) * 0.04;
        renderer.render(scene, camera);
      };
      const loop = () => {
        render();
        frame = requestAnimationFrame(loop);
      };
      const play = () => {
        if (running || !animate) return;
        running = true;
        clock.start();
        frame = requestAnimationFrame(loop);
      };
      const pause = () => {
        running = false;
        cancelAnimationFrame(frame);
      };
      const onVisibility = () => (document.hidden ? pause() : play());

      // Only draw while a see-through section is on screen (every themed section is translucent).
      const visible = new Set<Element>();
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        if (visible.size && !document.hidden) play();
        else pause();
      });
      const observeVeils = () => {
        observer.disconnect();
        visible.clear();
        document.querySelectorAll("main > section, main > div, footer").forEach((el) => observer.observe(el));
      };
      observeVeils();
      observeRef.current = observeVeils;

      render(); // First frame, also the only one under reduced motion.
      host.style.opacity = "1";

      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);

      cleanup = () => {
        pause();
        observer.disconnect();
        themeObserver.disconnect();
        observeRef.current = () => {};
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVisibility);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const handle = idle(() => void start());

    return () => {
      disposed = true;
      (window.cancelIdleCallback ?? window.clearTimeout)(handle as number);
      cleanup();
    };
  }, []);

  return <div ref={hostRef} aria-hidden className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-1000" />;
};
