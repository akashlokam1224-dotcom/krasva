import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, MessageSquare } from "lucide-react";
import { HERO_POSTER_URL, HERO_VIDEO_URL } from "../config/heroMedia";
import { STUDIO_CONTACT } from "../config/brand";

gsap.registerPlugin(ScrollTrigger);

export type SceneGrade = "warm-obsidian" | "amber-gold" | "midnight-cobalt";

interface HeroScrollStageProps {
  onExploreBuilds: () => void;
  onLaunchConcierge: () => void;
}

interface PaletteConfig {
  label: string;
  primary: [number, number, number];
  secondary: [number, number, number];
  accent: [number, number, number];
  fallbackClass: string;
}

const SCENE_GRADES: Record<SceneGrade, PaletteConfig> = {
  "warm-obsidian": {
    label: "Warm Obsidian",
    primary: [0.847, 0.765, 0.62], // #D8C39E champagne
    secondary: [0.902, 0.624, 0.271], // #E69F45 amber
    accent: [0.231, 0.275, 0.588], // #3B4696 deep cobalt-violet
    fallbackClass: "fluted-fallback-warm",
  },
  "amber-gold": {
    label: "Amber Gold",
    primary: [0.955, 0.785, 0.44], // luminous warm gold
    secondary: [0.915, 0.56, 0.195], // molten amber
    accent: [0.47, 0.305, 0.235], // burnished bronze-rose
    fallbackClass: "fluted-fallback-amber",
  },
  "midnight-cobalt": {
    label: "Midnight Cobalt",
    primary: [0.36, 0.435, 0.91], // luminous cobalt-violet
    secondary: [0.231, 0.275, 0.588], // #3B4696 deep cobalt
    accent: [0.847, 0.765, 0.62], // champagne edge glint
    fallbackClass: "fluted-fallback-cobalt",
  },
};

const GRADE_KEYS: SceneGrade[] = ["warm-obsidian", "amber-gold", "midnight-cobalt"];

const VERTEX_SHADER_SRC = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SRC = `
  precision highp float;

  varying vec2 v_uv;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;
  uniform vec3 u_colorPrimary;
  uniform vec3 u_colorSecondary;
  uniform vec3 u_colorAccent;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  // Organic multi-wave light field behind the fluted glass ribs
  vec3 sampleLightField(vec2 p, float t, vec2 mouse, float scroll) {
    // Scroll sweeps the luminous field gently upward
    vec2 q = p;
    q.y -= scroll * 0.42;

    // Cursor shifts the studio light source angle
    vec2 m = (mouse - 0.5) * vec2(0.45, 0.32);

    // Sweeping organic ribbon waves (matching nocturnal chiaroscuro troughs)
    float w1 = sin(q.x * 2.85 - t * 0.52 + sin(q.y * 2.15 + t * 0.36) * 1.15);
    float w2 = cos(q.x * 1.95 + q.y * 1.65 - t * 0.38 - m.x * 2.6);
    float w3 = sin((q.x - q.y * 0.75) * 3.4 + t * 0.44 + m.y * 2.1);

    // Deep dark obsidian troughs between crests for architectural drama
    float warmBand = smoothstep(-0.15, 0.92, w1 * 0.6 + w2 * 0.48);
    float amberCrest = pow(clamp(w1 * 0.52 + 0.5, 0.0, 1.0), 2.35) * smoothstep(-0.3, 0.85, w2);
    float cobaltWave = pow(clamp(-w1 * 0.5 + w3 * 0.52 + 0.28, 0.0, 1.0), 1.85);

    // Cursor-reactive soft volumetric spotlight
    float distMouse = length((p - mouse) * vec2(1.18, 0.85));
    float cursorBloom = exp(-distMouse * distMouse * 3.6);

    // Soft organic dark void drifting horizontally so black obsidian ribs breathe
    float voidCenter = 0.5 + 0.24 * sin(t * 0.28) - m.x * 0.4;
    float voidMask = smoothstep(0.08, 0.48, abs(p.x - voidCenter) + abs(p.y - 0.52) * 0.32);

    vec3 obsidian = vec3(0.027, 0.031, 0.039); // #07080A
    vec3 col = obsidian;

    // Layer deep cobalt-violet wave
    col += u_colorAccent * cobaltWave * 0.78 * (0.48 + 0.52 * voidMask);

    // Layer warm champagne-gold body
    col += u_colorPrimary * warmBand * 0.62 * (0.35 + 0.65 * voidMask);

    // Layer radiant amber specular core
    col += u_colorSecondary * amberCrest * 0.92;

    // Add cursor-following luminous refraction pool
    col += mix(u_colorPrimary, u_colorSecondary, 0.55) * cursorBloom * 0.42;

    // Soft blush-warm chromatic bridge where amber meets cobalt
    float bridge = clamp(warmBand * cobaltWave * 1.35, 0.0, 1.0);
    col += mix(u_colorPrimary, vec3(0.95, 0.68, 0.56), 0.45) * bridge * 0.45;

    return col;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    // Vertical fluted glass ribs — subtly widen as scroll progresses (0 -> 1)
    float baseRibs = mix(22.0, 34.0, clamp((aspect - 0.7) / 1.1, 0.0, 1.0));
    float ribCount = mix(baseRibs, baseRibs * 0.64, u_scroll);

    float ribCoord = uv.x * ribCount;
    float ribId = floor(ribCoord);
    float ribU = fract(ribCoord);

    // Cylindrical glass rib profile (-1 to +1 across each column)
    float nx = (ribU - 0.5) * 2.0;
    float curve = sin(nx * 1.5707963);

    // Cursor shifts refraction angle slightly across the glass flutes
    float mouseTilt = (u_mouse.x - 0.5) * 0.045;
    float refractAmt = (0.028 + u_scroll * 0.012);

    // Subtle per-rib optical phase offset so ribs catch light like machined architectural glass
    float ribJitter = (hash(vec2(ribId, 3.7)) - 0.5) * 0.008;

    // Chromatic dispersion across each cylindrical flute edge (R / G / B split)
    vec2 uvR = vec2(uv.x + curve * refractAmt * 1.18 + mouseTilt + ribJitter, uv.y + curve * 0.014);
    vec2 uvG = vec2(uv.x + curve * refractAmt * 1.00 + mouseTilt + ribJitter, uv.y + curve * 0.010);
    vec2 uvB = vec2(uv.x + curve * refractAmt * 0.80 + mouseTilt + ribJitter, uv.y + curve * 0.006);

    float r = sampleLightField(uvR, u_time, u_mouse, u_scroll).r;
    float g = sampleLightField(uvG, u_time, u_mouse, u_scroll).g;
    float b = sampleLightField(uvB, u_time, u_mouse, u_scroll).b;

    vec3 refracted = vec3(r, g, b);

    // Crisp architectural dark shadow groove between vertical ribs
    float leftGroove = smoothstep(0.0, 0.13, ribU);
    float rightGroove = smoothstep(1.0, 0.74, ribU);
    float grooveShadow = mix(0.16, 1.0, leftGroove * rightGroove);

    // Subtle cylindrical glass rim highlight along one shoulder of each flute
    float rimPos = clamp(0.18 + (u_mouse.x - 0.5) * 0.08, 0.08, 0.34);
    float glassRim = exp(-pow((ribU - rimPos) * 14.0, 2.0));
    float luma = dot(refracted, vec3(0.299, 0.587, 0.114));

    vec3 color = refracted * grooveShadow;
    color += (u_colorPrimary * 0.24 + vec3(0.08)) * glassRim * (0.28 + luma * 0.95);

    // Subtle scroll fade cleanly into #07080A obsidian at bottom and deep scroll
    float bottomFade = smoothstep(0.0, 0.36 + u_scroll * 0.28, uv.y);
    vec3 obsidian = vec3(0.027, 0.031, 0.039);
    color = mix(obsidian, color, bottomFade);
    color = mix(color, obsidian, u_scroll * 0.52);

    // Delicate editorial film grain to prevent banding
    float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.018;
    color += grain;

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function HeroScrollStage({
  onExploreBuilds,
  onLaunchConcierge,
}: HeroScrollStageProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);

  const [sceneGrade, setSceneGrade] = useState<SceneGrade>("warm-obsidian");
  const [webglReady, setWebglReady] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const targetGradeRef = useRef<SceneGrade>("warm-obsidian");
  targetGradeRef.current = sceneGrade;

  // Magnetic CTA state (compositor-only translate)
  const [primaryOffset, setPrimaryOffset] = useState({ x: 0, y: 0 });
  const [secondaryOffset, setSecondaryOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // GSAP ScrollTrigger choreography on the 180vh pinned scroll stage
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      scrollProgressRef.current = 0;
      return;
    }

    const ctx = gsap.context(() => {
      // Initial kinetic headline split-reveal (compositor properties only)
      const lines = outer.querySelectorAll(".hero-reveal-line");
      gsap.fromTo(
        lines,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.11,
          ease: "power4.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        ".hero-reveal-meta",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay: 0.34,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      // Drive shader scrollProgress (0 -> 1) and gentle scroll choreography
      ScrollTrigger.create({
        trigger: outer,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { yPercent: 0, opacity: 1, scale: 1 },
          {
            yPercent: -10,
            opacity: 0.24,
            scale: 0.975,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: outer,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      if (controlsRef.current) {
        gsap.fromTo(
          controlsRef.current,
          { y: 0, opacity: 1 },
          {
            y: -14,
            opacity: 0.35,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: outer,
              start: "35% top",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }
    }, outer);

    return () => ctx.revert();
  }, []);

  const staticRedrawRef = useRef<(() => void) | null>(null);

  // Real-Time WebGL2 / WebGL1 Fluted-Glass Light Refraction Shader
  useEffect(() => {
    if (HERO_VIDEO_URL) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      (canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        powerPreference: "high-performance",
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        powerPreference: "high-performance",
      }) as WebGLRenderingContext | null);

    if (!gl) {
      setWebglReady(false);
      return;
    }

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      setWebglReady(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setWebglReady(false);
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setWebglReady(false);
      return;
    }

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLocation = gl.getAttribLocation(program, "a_position");
    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uScroll = gl.getUniformLocation(program, "u_scroll");
    const uColorPrimary = gl.getUniformLocation(program, "u_colorPrimary");
    const uColorSecondary = gl.getUniformLocation(program, "u_colorSecondary");
    const uColorAccent = gl.getUniformLocation(program, "u_colorAccent");

    const mouseTarget = { x: 0.62, y: 0.44 };
    const mouseCurrent = { x: 0.62, y: 0.44 };

    // Smoothly interpolated palette values for real-time Scene Grade transitions
    const initialPalette = SCENE_GRADES[targetGradeRef.current];
    const currPrimary = [...initialPalette.primary];
    const currSecondary = [...initialPalette.secondary];
    const currAccent = [...initialPalette.accent];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouseTarget.x = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      mouseTarget.y = Math.min(
        Math.max(1 - (e.clientY - rect.top) / rect.height, 0),
        1
      );
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    // Pause drawing while the hero is off screen (it used to redraw for the whole visit)
    let heroVisible = true;
    let loopRunning = false;

    const drawFrame = (now: number) => {
      const elapsed = reducedMotion ? 1.8 : (now - startTime) * 0.001;

      // Smooth pointer damping
      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.055;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.055;

      // Smooth scene-grade palette interpolation
      const targetPalette = SCENE_GRADES[targetGradeRef.current];
      const lerpSpeed = reducedMotion ? 1 : 0.065;
      for (let i = 0; i < 3; i++) {
        currPrimary[i] += (targetPalette.primary[i] - currPrimary[i]) * lerpSpeed;
        currSecondary[i] += (targetPalette.secondary[i] - currSecondary[i]) * lerpSpeed;
        currAccent[i] += (targetPalette.accent[i] - currAccent[i]) * lerpSpeed;
      }

      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouseCurrent.x, mouseCurrent.y);
      gl.uniform1f(uScroll, scrollProgressRef.current);
      gl.uniform3f(uColorPrimary, currPrimary[0], currPrimary[1], currPrimary[2]);
      gl.uniform3f(uColorSecondary, currSecondary[0], currSecondary[1], currSecondary[2]);
      gl.uniform3f(uColorAccent, currAccent[0], currAccent[1], currAccent[2]);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion && heroVisible) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        loopRunning = false;
      }
    };

    staticRedrawRef.current = () => drawFrame(performance.now());
    loopRunning = true;
    rafId = requestAnimationFrame(drawFrame);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      if (heroVisible && !loopRunning && !reducedMotion) {
        loopRunning = true;
        rafId = requestAnimationFrame(drawFrame);
      }
    });
    if (outerRef.current) visibilityObserver.observe(outerRef.current);

    return () => {
      visibilityObserver.disconnect();
      staticRedrawRef.current = null;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      gl.deleteBuffer(positionBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [reducedMotion]);

  // Redraw single static frame when switching Scene Grade under prefers-reduced-motion
  useEffect(() => {
    if (reducedMotion && staticRedrawRef.current) {
      staticRedrawRef.current();
    }
  }, [sceneGrade, reducedMotion]);

  const handleMagneticMove = (
    e: React.MouseEvent<HTMLButtonElement>,
    setter: (v: { x: number; y: number }) => void
  ) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    setter({ x: dx, y: dy });
  };

  return (
    <section
      id="top"
      ref={outerRef}
      aria-label="Krasva Studio Hero"
      className="relative h-[180vh] w-full bg-[#07080A]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Layer: Optional Video Override, Live WebGL2 Fluted-Glass Canvas, or Static Fallback */}
        {HERO_VIDEO_URL ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={HERO_VIDEO_URL}
            poster={HERO_POSTER_URL || undefined}
            autoPlay
            loop
            muted
            playsInline
          />
        ) : webglReady ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full block"
          />
        ) : (
          <div
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full transition-all duration-500 ${SCENE_GRADES[sceneGrade].fallbackClass}`}
          />
        )}

        {/* Dark Directional Readability Scrim so bone-white serif typography stays razor crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,8,10,0.52) 0%, rgba(7,8,10,0.46) 38%, rgba(7,8,10,0.74) 78%, rgba(7,8,10,0.96) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 72% 62% at 32% 52%, rgba(7,8,10,0.58) 0%, rgba(7,8,10,0.12) 70%, rgba(7,8,10,0.45) 100%)",
          }}
        />

        {/* Foreground Editorial Architecture */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1220px] flex-col justify-between px-5 sm:px-8 pt-24 pb-8 sm:pb-10">
          {/* Top quiet studio provenance row */}
          <div className="hero-reveal-meta flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4 text-[12.5px] text-[#B8B4AC]">
            <div className="flex items-center gap-2.5">
              <span>Design &amp; Engineering Studio</span>
              <span aria-hidden="true" className="text-[#D8C39E]/70">
                ·
              </span>
              <span className="text-[#F4F2ED]/85">{STUDIO_CONTACT.cities.join(" & ")}</span>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 font-mono text-[11.5px] text-[#9A9893] tabular-nums">
              <span>Web Flagships</span>
              <span aria-hidden="true">/</span>
              <span>AI Agents</span>
              <span aria-hidden="true">/</span>
              <span>Spatial 3D</span>
            </div>
          </div>

          {/* Center Kinetic Editorial Headline & Magnetic CTAs */}
          <div ref={headlineRef} className="my-auto max-w-[920px] py-4 will-change-transform">
            <h1 className="font-serif font-light text-[#F4F2ED] tracking-[-0.02em] leading-[0.98] text-[clamp(2.75rem,6.4vw,5.65rem)]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-reveal-line block">Digital Flagships,</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-reveal-line block">
                  Intelligent <em className="italic font-normal text-[#D8C39E]">Agents</em>
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-reveal-line block">&amp; 3D Spaces.</span>
              </span>
            </h1>

            <p className="hero-reveal-meta mt-5 max-w-[52ch] text-[15px] sm:text-[16px] leading-[1.6] text-[#C8C5BE]">
              Luxury websites, 24/7 AI booking agents, and interactive 3D walkthroughs built to turn
              attention into revenue.
            </p>

            {/* Magnetic Primary & Secondary CTAs */}
            <div className="hero-reveal-meta mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreBuilds}
                onMouseMove={(e) => handleMagneticMove(e, setPrimaryOffset)}
                onMouseLeave={() => setPrimaryOffset({ x: 0, y: 0 })}
                style={{
                  transform: `translate3d(${primaryOffset.x}px, ${primaryOffset.y}px, 0)`,
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D8C39E] px-6 py-3.5 text-[14px] font-medium text-[#07080A] hover:bg-[#E7D8BC] transition-[background-color,transform] duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Builds</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onLaunchConcierge}
                onMouseMove={(e) => handleMagneticMove(e, setSecondaryOffset)}
                onMouseLeave={() => setSecondaryOffset({ x: 0, y: 0 })}
                style={{
                  transform: `translate3d(${secondaryOffset.x}px, ${secondaryOffset.y}px, 0)`,
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0E1014]/75 backdrop-blur-md border border-white/[0.14] px-6 py-3.5 text-[14px] font-medium text-[#F4F2ED] hover:border-[#D8C39E]/60 hover:bg-[#14171D]/90 transition-[background-color,border-color,transform] duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquare className="h-4 w-4 text-[#D8C39E]" aria-hidden="true" />
                <span>Launch Studio AI</span>
              </button>
            </div>
          </div>

          {/* Bottom Interactive Scene Grade Switcher & Scroll Cue */}
          <div ref={controlsRef} className="relative z-20 will-change-transform">
            <div className="hero-reveal-meta flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/[0.08] pt-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[12px] text-[#9A9893] whitespace-nowrap">Scene Grade</span>
                <div
                  role="group"
                  aria-label="Scene Grade lighting palette"
                  className="inline-flex flex-wrap max-w-full items-center gap-1 rounded-2xl sm:rounded-full bg-[#0E1014]/80 backdrop-blur-md border border-white/[0.09] p-1"
                >
                  {GRADE_KEYS.map((key) => {
                    const active = sceneGrade === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSceneGrade(key)}
                        className={`rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11.5px] sm:text-[12.5px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? "bg-[#D8C39E] text-[#07080A]"
                            : "text-[#B8B4AC] hover:text-[#F4F2ED] hover:bg-white/[0.05]"
                        }`}
                      >
                        {SCENE_GRADES[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-3 text-[12.5px] text-[#9A9893]">
                <span>Move cursor to refract light</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="text-[#D8C39E]/90">Scroll to widen glass</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
