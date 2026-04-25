'use client';

import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';

const vertex_shader = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 v_uv;
  void main() {
    v_uv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

// Liquid gradient mesh: warps simplex-ish noise to interpolate between
// deep base, molten orange, glow, and an icy electric whisper.
const fragment_shader = /* glsl */ `
  precision highp float;

  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;

  varying vec2 v_uv;

  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}

  float snoise(vec2 v){
    const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
    vec2 i=floor(v+dot(v,C.yy));
    vec2 x0=v-i+dot(i,C.xx);
    vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
    vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1;
    i=mod289(i);
    vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
    vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);
    m=m*m; m=m*m;
    vec3 x=2.0*fract(p*C.www)-1.0;
    vec3 h=abs(x)-0.5;
    vec3 ox=floor(x+0.5);
    vec3 a0=x-ox;
    m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
    vec3 g;
    g.x=a0.x*x0.x+h.x*x0.y;
    g.yz=a0.yz*x12.xz+h.yz*x12.yw;
    return 130.0*dot(m,g);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    vec2 mouse = u_mouse - 0.5;
    mouse.x *= u_resolution.x / u_resolution.y;

    float t = u_time * 0.06;

    float n1 = snoise(uv * 1.4 + vec2(t, -t * 0.7));
    float n2 = snoise(uv * 2.2 - vec2(t * 0.6, t * 0.4) + n1 * 0.6);
    float n3 = snoise(uv * 0.8 + vec2(-t * 0.3, t * 0.5) + n2 * 0.4);

    float warp = n1 * 0.55 + n2 * 0.3 + n3 * 0.4;

    float dist_to_mouse = length(uv - mouse);
    float mouse_pull = smoothstep(0.85, 0.05, dist_to_mouse) * 0.55;
    warp += mouse_pull * sin(u_time * 0.4 + dist_to_mouse * 6.0);

    vec3 base    = vec3(0.039, 0.039, 0.058);
    vec3 surface = vec3(0.071, 0.071, 0.105);
    vec3 molten  = vec3(1.000, 0.369, 0.102);
    vec3 glow    = vec3(1.000, 0.710, 0.478);
    vec3 electric= vec3(0.431, 0.906, 1.000);

    vec3 color = mix(base, surface, smoothstep(-0.2, 0.4, warp));
    color = mix(color, molten, smoothstep(0.55, 1.05, warp + mouse_pull * 0.45));
    color = mix(color, glow, smoothstep(0.95, 1.45, warp + mouse_pull * 0.6));
    color = mix(color, electric * 0.55, smoothstep(-1.1, -0.65, warp) * 0.35);

    float vignette = smoothstep(1.25, 0.25, length(uv));
    color *= mix(0.55, 1.05, vignette);

    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    color += (grain - 0.5) * 0.03;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export const ShaderCanvas = () => {
  const container_ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const container = container_ref.current;
    if (!container) return;

    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio || 1, 1.6),
      alpha: false,
      antialias: false
    });
    const gl = renderer.gl;
    gl.clearColor(0.039, 0.039, 0.058, 1);
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: vertex_shader,
      fragment: fragment_shader,
      uniforms: {
        u_time: { value: 0 },
        u_resolution: { value: [container.clientWidth, container.clientHeight] },
        u_mouse: { value: [0.5, 0.5] }
      }
    });
    const mesh = new Mesh(gl, { geometry, program });

    const target_mouse: [number, number] = [0.5, 0.5];
    const current_mouse: [number, number] = [0.5, 0.5];

    const on_resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      program.uniforms.u_resolution.value = [w * renderer.dpr, h * renderer.dpr];
    };

    const on_mouse = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      target_mouse[0] = (e.clientX - rect.left) / rect.width;
      target_mouse[1] = 1 - (e.clientY - rect.top) / rect.height;
    };

    on_resize();
    window.addEventListener('resize', on_resize);
    window.addEventListener('mousemove', on_mouse, { passive: true });

    let raf_id = 0;
    let running = true;
    const start = performance.now();

    const tick = () => {
      if (!running) return;
      const now = performance.now();
      program.uniforms.u_time.value = (now - start) / 1000;
      current_mouse[0] += (target_mouse[0] - current_mouse[0]) * 0.06;
      current_mouse[1] += (target_mouse[1] - current_mouse[1]) * 0.06;
      program.uniforms.u_mouse.value = current_mouse;
      renderer.render({ scene: mesh });
      raf_id = requestAnimationFrame(tick);
    };
    raf_id = requestAnimationFrame(tick);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        if (visible && !running) {
          running = true;
          raf_id = requestAnimationFrame(tick);
        } else if (!visible && running) {
          running = false;
          cancelAnimationFrame(raf_id);
        }
      },
      { threshold: 0 }
    );
    observer.observe(container);

    return () => {
      observer.disconnect();
      running = false;
      cancelAnimationFrame(raf_id);
      window.removeEventListener('resize', on_resize);
      window.removeEventListener('mousemove', on_mouse);
      gl.canvas.remove();
      try {
        const ext = gl.getExtension('WEBGL_lose_context');
        ext?.loseContext();
      } catch {
        /* noop */
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        ref={container_ref}
        className="absolute inset-0 mask_fade_y"
        style={{ filter: 'saturate(1.05)' }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 50%, transparent 0%, rgba(10,10,15,0.35) 60%, rgba(10,10,15,0.95) 100%)'
        }}
      />
    </div>
  );
};
