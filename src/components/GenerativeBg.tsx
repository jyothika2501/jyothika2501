import { useEffect, useRef } from 'react';

const vertexShader = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision mediump float;
  uniform float time;
  uniform vec2 resolution;
  uniform vec2 mouse;

  vec3 palette(float t) {
    vec3 a = vec3(0.1, 0.07, 0.09);
    vec3 b = vec3(0.3, 0.15, 0.18);
    vec3 c = vec3(0.78, 0.66, 0.49);
    vec3 d = vec3(0.83, 0.51, 0.56);
    return a + b * cos(6.28318 * (c * t + d));
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution;
    vec2 m = mouse / resolution;

    float dist = length(uv - m) * 1.2;
    float wave = sin(uv.x * 2.5 + time * 0.3) * 0.5 + 0.5;
    float wave2 = cos(uv.y * 2.0 + time * 0.2 + dist * 0.5) * 0.5 + 0.5;
    float wave3 = sin((uv.x + uv.y) * 1.5 + time * 0.15) * 0.5 + 0.5;

    float t = wave * 0.3 + wave2 * 0.3 + wave3 * 0.2 + dist * 0.2;
    vec3 color = palette(t + time * 0.03);

    color *= 0.5 + 0.5 * smoothstep(1.5, 0.0, dist);
    color = mix(color, vec3(0.1, 0.07, 0.09), 0.3);
    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function GenerativeBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const vs = gl.createShader(gl.VERTEX_SHADER)!;
    gl.shaderSource(vs, vertexShader);
    gl.compileShader(vs);

    const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
    gl.shaderSource(fs, fragmentShader);
    gl.compileShader(fs);

    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, 'time');
    const resLoc = gl.getUniformLocation(program, 'resolution');
    const mouseLoc = gl.getUniformLocation(program, 'mouse');

    let frame: number;
    const start = Date.now();

    const render = () => {
      const t = (Date.now() - start) / 1000;
      gl.uniform1f(timeLoc, t);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform2f(mouseLoc, mouseRef.current.x * canvas.width, (1 - mouseRef.current.y) * canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      frame = requestAnimationFrame(render);
    };
    render();

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight };
    };
    window.addEventListener('mousemove', handleMouse);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.6 }}
    />
  );
}
