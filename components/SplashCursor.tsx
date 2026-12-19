import React, { useEffect, useRef } from 'react';

export interface SplashCursorProps {
  colors?: string[];
  rainbow?: boolean;
  size?: number;
  force?: number;
  swirl?: number;
  trail?: number;
  clickSplash?: boolean;
  colorSpeed?: number;
  intensity?: number;
  momentum?: number;
  glow?: number;
  contained?: boolean;
  quality?: 'low' | 'medium' | 'high';
  theme?: 'dark' | 'light';
  zIndex?: number;
  className?: string;
  style?: React.CSSProperties;
}

interface FBO {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  attach: (id: number) => number;
}

interface DoubleFBO {
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  read: FBO;
  write: FBO;
  swap: () => void;
}

const SplashCursor: React.FC<SplashCursorProps> = ({
  colors = ['#10b981', '#ffffff', '#f97316'],
  rainbow = false,
  size = 0.14,
  force = 0.56,
  swirl = 0.7,
  trail = 0.2,
  clickSplash = true,
  colorSpeed = 0.245,
  intensity = 0.07,
  momentum = 0.7,
  glow = 0.14,
  contained = true,
  quality = 'high',
  theme = 'light',
  zIndex = 30,
  className = '',
  style,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorsKey = colors.join(',');
  const settingsRef = useRef({
    colors,
    rainbow,
    size,
    force,
    swirl,
    trail,
    clickSplash,
    colorSpeed,
    intensity,
    momentum,
    glow,
  });
  settingsRef.current = {
    colors,
    rainbow,
    size,
    force,
    swirl,
    trail,
    clickSplash,
    colorSpeed,
    intensity,
    momentum,
    glow,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) return undefined;

    const simRes = quality === 'low' ? 64 : quality === 'medium' ? 96 : 128;
    const dyeRes = quality === 'low' ? 256 : quality === 'medium' ? 512 : 1024;
    const densityDissipation = Math.max(0.2, 4.0 - trail * 3.2);
    const velocityDissipation = Math.max(0.15, 2.2 / Math.max(0.5, momentum));
    const splatRadius = 0.25 * size;
    const splatForce = 6000 * force;
    const curlStrength = swirl * 18;

    const params = { alpha: true, depth: false, stencil: false, antialias: false, preserveDrawingBuffer: false };
    let gl = canvas.getContext('webgl2', params) as WebGL2RenderingContext | WebGLRenderingContext | null;
    const isWebGL2 = Boolean(gl && typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext);
    if (!gl) {
      gl = (canvas.getContext('webgl', params) || canvas.getContext('experimental-webgl', params)) as WebGLRenderingContext | null;
    }
    if (!gl) return undefined;

    let halfFloatTexType: number;
    let supportLinearFiltering = false;
    if (isWebGL2) {
      const gl2 = gl as WebGL2RenderingContext;
      gl2.getExtension('EXT_color_buffer_float');
      supportLinearFiltering = Boolean(gl2.getExtension('OES_texture_float_linear'));
      halfFloatTexType = gl2.HALF_FLOAT;
    } else {
      const halfFloat = gl.getExtension('OES_texture_half_float');
      supportLinearFiltering = Boolean(gl.getExtension('OES_texture_half_float_linear'));
      halfFloatTexType = halfFloat ? halfFloat.HALF_FLOAT_OES : gl.UNSIGNED_BYTE;
    }

    const getSupportedFormat = (
      internalFormat: number,
      format: number,
      type: number
    ): { internalFormat: number; format: number } | null => {
      const tex = gl!.createTexture();
      gl!.bindTexture(gl!.TEXTURE_2D, tex);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.NEAREST);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.NEAREST);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);
      const fbo = gl!.createFramebuffer();
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
      gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, tex, 0);
      const status = gl!.checkFramebufferStatus(gl!.FRAMEBUFFER);
      gl!.deleteTexture(tex);
      gl!.deleteFramebuffer(fbo);
      if (status === gl!.FRAMEBUFFER_COMPLETE) return { internalFormat, format };
      if (isWebGL2) {
        const gl2 = gl as WebGL2RenderingContext;
        if (internalFormat === gl2.R16F) return getSupportedFormat(gl2.RG16F, gl2.RG, type);
        if (internalFormat === gl2.RG16F) return getSupportedFormat(gl2.RGBA16F, gl2.RGBA, type);
      }
      return null;
    };

    const formatRGBA = isWebGL2
      ? getSupportedFormat((gl as WebGL2RenderingContext).RGBA16F, gl.RGBA, halfFloatTexType)
      : { internalFormat: gl.RGBA, format: gl.RGBA };
    const formatRG = isWebGL2
      ? getSupportedFormat((gl as WebGL2RenderingContext).RG16F, (gl as WebGL2RenderingContext).RG, halfFloatTexType)
      : { internalFormat: gl.RGBA, format: gl.RGBA };
    const formatR = isWebGL2
      ? getSupportedFormat((gl as WebGL2RenderingContext).R16F, (gl as WebGL2RenderingContext).RED, halfFloatTexType)
      : { internalFormat: gl.RGBA, format: gl.RGBA };

    if (!formatRGBA || !formatRG || !formatR) return undefined;

    const compileShader = (type: number, source: string, keywords?: string[]) => {
      const prefix = keywords ? keywords.map(k => `#define ${k}\n`).join('') : '';
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, prefix + source);
      gl!.compileShader(shader);
      return shader;
    };

    const createProgram = (vsSrc: string, fsSrc: string, keywords?: string[]) => {
      const program = gl!.createProgram();
      const vs = compileShader(gl!.VERTEX_SHADER, vsSrc);
      const fs = compileShader(gl!.FRAGMENT_SHADER, fsSrc, keywords);
      if (!program || !vs || !fs) return null;
      gl!.attachShader(program, vs);
      gl!.attachShader(program, fs);
      gl!.linkProgram(program);
      const uniforms: Record<string, WebGLUniformLocation | null> = {};
      const count = gl!.getProgramParameter(program, gl!.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const info = gl!.getActiveUniform(program, i);
        if (info) uniforms[info.name] = gl!.getUniformLocation(program, info.name);
      }
      return { program, uniforms };
    };

    const baseVertexShader = `
      precision highp float;
      attribute vec2 aPosition;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform vec2 texelSize;
      void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const clearShader = `
      precision mediump float;
      varying highp vec2 vUv;
      uniform sampler2D uTexture;
      uniform float value;
      void main () {
        gl_FragColor = value * texture2D(uTexture, vUv);
      }
    `;

    const displayShader = `
      precision highp float;
      varying highp vec2 vUv;
      uniform sampler2D uTexture;
      uniform float uIntensity;
      uniform float uGlow;
      void main () {
        vec3 c = texture2D(uTexture, vUv).rgb * uIntensity;
        float a = max(c.r, max(c.g, c.b));
        c += c * uGlow * 0.65;
        gl_FragColor = vec4(c, clamp(a, 0.0, 0.92));
      }
    `;

    const splatShader = `
      precision highp float;
      varying highp vec2 vUv;
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;
      void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture2D(uTarget, vUv).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
      }
    `;

    const advectionShader = `
      precision highp float;
      varying highp vec2 vUv;
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform vec2 dyeTexelSize;
      uniform float dt;
      uniform float dissipation;
      vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
        vec2 st = uv / tsize - 0.5;
        vec2 iuv = floor(st);
        vec2 fuv = fract(st);
        vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
        vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
        vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
        vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
        return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
      }
      void main () {
        #ifdef MANUAL_FILTERING
          vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
          vec4 result = bilerp(uSource, coord, dyeTexelSize);
        #else
          vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
          vec4 result = texture2D(uSource, coord);
        #endif
        float decay = 1.0 + dissipation * dt;
        gl_FragColor = result / decay;
      }
    `;

    const divergenceShader = `
      precision mediump float;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;
      void main () {
        float L = texture2D(uVelocity, vL).x;
        float R = texture2D(uVelocity, vR).x;
        float T = texture2D(uVelocity, vT).y;
        float B = texture2D(uVelocity, vB).y;
        vec2 C = texture2D(uVelocity, vUv).xy;
        if (vL.x < 0.0) { L = -C.x; }
        if (vR.x > 1.0) { R = -C.x; }
        if (vT.y > 1.0) { T = -C.y; }
        if (vB.y < 0.0) { B = -C.y; }
        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
      }
    `;

    const curlShader = `
      precision mediump float;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;
      void main () {
        float L = texture2D(uVelocity, vL).y;
        float R = texture2D(uVelocity, vR).y;
        float T = texture2D(uVelocity, vT).x;
        float B = texture2D(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
      }
    `;

    const vorticityShader = `
      precision highp float;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;
      uniform sampler2D uCurl;
      uniform float curl;
      uniform float dt;
      void main () {
        float L = texture2D(uCurl, vL).x;
        float R = texture2D(uCurl, vR).x;
        float T = texture2D(uCurl, vT).x;
        float B = texture2D(uCurl, vB).x;
        float C = texture2D(uCurl, vUv).x;
        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity += force * dt;
        velocity = min(max(velocity, -1000.0), 1000.0);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
    `;

    const pressureShader = `
      precision mediump float;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;
      void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        float divergence = texture2D(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
      }
    `;

    const gradientSubtractShader = `
      precision mediump float;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;
      void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
    `;

    const clearProg = createProgram(baseVertexShader, clearShader);
    const displayProg = createProgram(baseVertexShader, displayShader);
    const splatProg = createProgram(baseVertexShader, splatShader);
    const advectionProg = createProgram(
      baseVertexShader,
      advectionShader,
      supportLinearFiltering ? undefined : ['MANUAL_FILTERING']
    );
    const divergenceProg = createProgram(baseVertexShader, divergenceShader);
    const curlProg = createProgram(baseVertexShader, curlShader);
    const vorticityProg = createProgram(baseVertexShader, vorticityShader);
    const pressureProg = createProgram(baseVertexShader, pressureShader);
    const gradSubtractProg = createProgram(baseVertexShader, gradientSubtractShader);

    if (
      !clearProg ||
      !displayProg ||
      !splatProg ||
      !advectionProg ||
      !divergenceProg ||
      !curlProg ||
      !vorticityProg ||
      !pressureProg ||
      !gradSubtractProg
    ) {
      return undefined;
    }

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    const elemBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elemBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    const blit = (target: FBO | null) => {
      if (!target) {
        gl!.viewport(0, 0, gl!.drawingBufferWidth, gl!.drawingBufferHeight);
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
      } else {
        gl!.viewport(0, 0, target.width, target.height);
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, target.fbo);
      }
      gl!.drawElements(gl!.TRIANGLES, 6, gl!.UNSIGNED_SHORT, 0);
    };

    const createFBO = (w: number, h: number, internalFormat: number, format: number, type: number, param: number): FBO => {
      gl!.activeTexture(gl!.TEXTURE0);
      const texture = gl!.createTexture()!;
      gl!.bindTexture(gl!.TEXTURE_2D, texture);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, param);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, param);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);
      const fbo = gl!.createFramebuffer()!;
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
      gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, texture, 0);
      gl!.viewport(0, 0, w, h);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      return {
        texture,
        fbo,
        width: w,
        height: h,
        texelSizeX: 1 / w,
        texelSizeY: 1 / h,
        attach(id: number) {
          gl!.activeTexture(gl!.TEXTURE0 + id);
          gl!.bindTexture(gl!.TEXTURE_2D, texture);
          return id;
        },
      };
    };

    const createDoubleFBO = (
      w: number,
      h: number,
      internalFormat: number,
      format: number,
      type: number,
      param: number
    ): DoubleFBO => {
      let fbo1 = createFBO(w, h, internalFormat, format, type, param);
      let fbo2 = createFBO(w, h, internalFormat, format, type, param);
      return {
        width: w,
        height: h,
        texelSizeX: fbo1.texelSizeX,
        texelSizeY: fbo1.texelSizeY,
        get read() {
          return fbo1;
        },
        set read(v) {
          fbo1 = v;
        },
        get write() {
          return fbo2;
        },
        set write(v) {
          fbo2 = v;
        },
        swap() {
          const temp = fbo1;
          fbo1 = fbo2;
          fbo2 = temp;
        },
      };
    };

    const getRes = (res: number) => {
      let aspectRatio = gl!.drawingBufferWidth / Math.max(1, gl!.drawingBufferHeight);
      if (aspectRatio < 1) aspectRatio = 1 / aspectRatio;
      const min = Math.round(res);
      const max = Math.round(res * aspectRatio);
      return gl!.drawingBufferWidth > gl!.drawingBufferHeight
        ? { width: max, height: min }
        : { width: min, height: max };
    };

    let dye: DoubleFBO;
    let velocity: DoubleFBO;
    let divergence: FBO;
    let curl: FBO;
    let pressure: DoubleFBO;

    const initFBOs = () => {
      const simSize = getRes(simRes);
      const dyeSize = getRes(dyeRes);
      const filtering = supportLinearFiltering ? gl!.LINEAR : gl!.NEAREST;
      gl!.disable(gl!.BLEND);
      dye = createDoubleFBO(dyeSize.width, dyeSize.height, formatRGBA.internalFormat, formatRGBA.format, halfFloatTexType, filtering);
      velocity = createDoubleFBO(simSize.width, simSize.height, formatRG.internalFormat, formatRG.format, halfFloatTexType, filtering);
      divergence = createFBO(simSize.width, simSize.height, formatR.internalFormat, formatR.format, halfFloatTexType, gl!.NEAREST);
      curl = createFBO(simSize.width, simSize.height, formatR.internalFormat, formatR.format, halfFloatTexType, gl!.NEAREST);
      pressure = createDoubleFBO(simSize.width, simSize.height, formatR.internalFormat, formatR.format, halfFloatTexType, gl!.NEAREST);
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        initFBOs();
      }
    };

    resizeCanvas();

    let hue = 0;
    const hsvToRgb = (h: number, s: number, v: number): [number, number, number] => {
      const i = Math.floor(h * 6);
      const f = h * 6 - i;
      const p = v * (1 - s);
      const q = v * (1 - f * s);
      const t = v * (1 - (1 - f) * s);
      switch (i % 6) {
        case 0: return [v, t, p];
        case 1: return [q, v, p];
        case 2: return [p, v, t];
        case 3: return [p, q, v];
        case 4: return [t, p, v];
        default: return [v, p, q];
      }
    };

    const parseHex = (hex: string): [number, number, number] => {
      const clean = hex.replace('#', '').trim();
      const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
      const n = parseInt(full, 16);
      if (Number.isNaN(n)) return [0.95, 0.42, 0.08];
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    };

    const paletteRgb = (colors.length ? colors : ['#10b981', '#ffffff', '#f97316']).map(parseHex);

    const nextColor = () => {
      if (rainbow) {
        const [r, g, b] = hsvToRgb(hue % 1, 0.9, 1.0);
        return [r * 0.25, g * 0.25, b * 0.25];
      }
      const len = paletteRgb.length;
      const pos = ((hue % 1) + 1) % 1 * len;
      const idx = Math.floor(pos) % len;
      const next = (idx + 1) % len;
      const t = pos - Math.floor(pos);
      const a = paletteRgb[idx];
      const b = paletteRgb[next];
      return [
        (a[0] + (b[0] - a[0]) * t) * 0.28,
        (a[1] + (b[1] - a[1]) * t) * 0.28,
        (a[2] + (b[2] - a[2]) * t) * 0.28,
      ];
    };

    const splat = (x: number, y: number, dx: number, dy: number, col: number[]) => {
      const aspect = canvas.width / Math.max(1, canvas.height);
      const radius = (splatRadius / 100) * (aspect > 1 ? aspect : 1);

      gl!.useProgram(splatProg.program);
      gl!.uniform1i(splatProg.uniforms.uTarget, velocity.read.attach(0));
      gl!.uniform1f(splatProg.uniforms.aspectRatio, aspect);
      gl!.uniform2f(splatProg.uniforms.point, x, y);
      gl!.uniform3f(splatProg.uniforms.color, dx, dy, 0);
      gl!.uniform1f(splatProg.uniforms.radius, radius);
      blit(velocity.write);
      velocity.swap();

      gl!.uniform1i(splatProg.uniforms.uTarget, dye.read.attach(0));
      gl!.uniform3f(splatProg.uniforms.color, col[0], col[1], col[2]);
      blit(dye.write);
      dye.swap();
    };

    const pointer = { x: 0, y: 0, prevX: 0, prevY: 0, moved: false, color: nextColor() };
    let lastTime = Date.now();
    let raf = 0;

    const step = (dt: number) => {
      gl!.disable(gl!.BLEND);

      gl!.useProgram(curlProg.program);
      gl!.uniform2f(curlProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl!.uniform1i(curlProg.uniforms.uVelocity, velocity.read.attach(0));
      blit(curl);

      gl!.useProgram(vorticityProg.program);
      gl!.uniform2f(vorticityProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl!.uniform1i(vorticityProg.uniforms.uVelocity, velocity.read.attach(0));
      gl!.uniform1i(vorticityProg.uniforms.uCurl, curl.attach(1));
      gl!.uniform1f(vorticityProg.uniforms.curl, curlStrength);
      gl!.uniform1f(vorticityProg.uniforms.dt, dt);
      blit(velocity.write);
      velocity.swap();

      gl!.useProgram(divergenceProg.program);
      gl!.uniform2f(divergenceProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl!.uniform1i(divergenceProg.uniforms.uVelocity, velocity.read.attach(0));
      blit(divergence);

      gl!.useProgram(clearProg.program);
      gl!.uniform1i(clearProg.uniforms.uTexture, pressure.read.attach(0));
      gl!.uniform1f(clearProg.uniforms.value, 0.8);
      blit(pressure.write);
      pressure.swap();

      gl!.useProgram(pressureProg.program);
      gl!.uniform2f(pressureProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl!.uniform1i(pressureProg.uniforms.uDivergence, divergence.attach(0));
      for (let i = 0; i < 16; i++) {
        gl!.uniform1i(pressureProg.uniforms.uPressure, pressure.read.attach(1));
        blit(pressure.write);
        pressure.swap();
      }

      gl!.useProgram(gradSubtractProg.program);
      gl!.uniform2f(gradSubtractProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl!.uniform1i(gradSubtractProg.uniforms.uPressure, pressure.read.attach(0));
      gl!.uniform1i(gradSubtractProg.uniforms.uVelocity, velocity.read.attach(1));
      blit(velocity.write);
      velocity.swap();

      gl!.useProgram(advectionProg.program);
      gl!.uniform2f(advectionProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      if (!supportLinearFiltering) {
        gl!.uniform2f(advectionProg.uniforms.dyeTexelSize, velocity.texelSizeX, velocity.texelSizeY);
      }
      const velId = velocity.read.attach(0);
      gl!.uniform1i(advectionProg.uniforms.uVelocity, velId);
      gl!.uniform1i(advectionProg.uniforms.uSource, velId);
      gl!.uniform1f(advectionProg.uniforms.dt, dt);
      gl!.uniform1f(advectionProg.uniforms.dissipation, velocityDissipation);
      blit(velocity.write);
      velocity.swap();

      if (!supportLinearFiltering) {
        gl!.uniform2f(advectionProg.uniforms.dyeTexelSize, dye.texelSizeX, dye.texelSizeY);
      }
      gl!.uniform1i(advectionProg.uniforms.uVelocity, velocity.read.attach(0));
      gl!.uniform1i(advectionProg.uniforms.uSource, dye.read.attach(1));
      gl!.uniform1f(advectionProg.uniforms.dissipation, densityDissipation);
      blit(dye.write);
      dye.swap();
    };

    const render = () => {
      gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);
      gl!.enable(gl!.BLEND);
      gl!.useProgram(displayProg.program);
      gl!.uniform1i(displayProg.uniforms.uTexture, dye.read.attach(0));
      gl!.uniform1f(displayProg.uniforms.uIntensity, intensity * 2.2);
      gl!.uniform1f(displayProg.uniforms.uGlow, glow);
      blit(null);
    };

    const update = () => {
      const now = Date.now();
      const dt = Math.min((now - lastTime) / 1000, 0.016667);
      lastTime = now;
      resizeCanvas();

      hue += dt * colorSpeed;
      pointer.color = nextColor();

      if (pointer.moved) {
        pointer.moved = false;
        const dx = (pointer.x - pointer.prevX) * splatForce;
        const dy = (pointer.y - pointer.prevY) * splatForce;
        splat(pointer.x, pointer.y, dx, dy, pointer.color);
      }

      step(dt);
      render();
      raf = requestAnimationFrame(update);
    };

    const toNorm = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = (clientX - rect.left) / Math.max(1, rect.width);
      const y = 1.0 - (clientY - rect.top) / Math.max(1, rect.height);
      return { x, y, inside: x >= 0 && x <= 1 && y >= 0 && y <= 1 };
    };

    const onPointerMove = (e: PointerEvent) => {
      const pos = toNorm(e.clientX, e.clientY);
      if (!pos.inside) return;
      pointer.prevX = pointer.x || pos.x;
      pointer.prevY = pointer.y || pos.y;
      pointer.x = pos.x;
      pointer.y = pos.y;
      pointer.moved = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!clickSplash) return;
      const pos = toNorm(e.clientX, e.clientY);
      if (!pos.inside) return;
      for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2 + Math.random() * 0.5;
        const mag = 320 * force;
        splat(pos.x, pos.y, Math.cos(angle) * mag, Math.sin(angle) * mag, nextColor());
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    raf = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [colorsKey, rainbow, size, force, swirl, trail, clickSplash, colorSpeed, intensity, momentum, glow, quality]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`${contained ? 'absolute inset-0' : 'fixed inset-0'} w-full h-full pointer-events-none ${className}`.trim()}
      style={{ zIndex, ...style }}
    />
  );
};

export default SplashCursor;
