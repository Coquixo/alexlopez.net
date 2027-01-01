/* A picture made of short horizontal dashes that assemble, morph, and part around the pointer. */
/** Size of the sheet that the drawings in shapes.ts use. */
const SHEET = { w: 170, h: 189 };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Turns a drawing into [x, y, length, tone 0–9] for every dash. */
export function scan(draw: (c: CanvasRenderingContext2D) => void): number[] {
  const { w: W, h: H } = SHEET;
  const sheet = new OffscreenCanvas(W, H);
  const c = sheet.getContext('2d', { willReadFrequently: true }) as unknown as CanvasRenderingContext2D;
  draw(c);
  const { data } = c.getImageData(0, 0, W, H);
  const out: number[] = [];
  for (let y = 0; y < H - 1; y += 2) {
    for (let x = 0; x < W; ) {
      const at = (y * W + x) * 4;
      if (data[at + 3] < 128) { x++; continue; }
      const light = data[at] / 255;
      const most = Math.round(1 + light * 5);
      let length = 1;
      while (length < most && x + length < W) {
        const next = at + length * 4;
        if (data[next + 3] < 128 || Math.abs(data[next] - data[at]) > 40) break;
        length++;
      }
      out.push(x, y, length, Math.round(light * 9));
      x += length + 1;
    }
  }
  return out;
}

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const columns = 8;
// Ice blue on the left to violet on the right; brighter dashes lean towards white.
const colours = Array.from({ length: columns * 10 }, (_, i) => {
  const tone = (i % 10) / 9;
  const hue = mix([92, 208, 255], [172, 130, 255], Math.floor(i / 10) / (columns - 1));
  return { colour: `rgb(${mix(hue, [255, 255, 255], tone * 0.45)})`, alpha: 0.26 + 0.74 * tone };
});

export function dashes(canvas: HTMLCanvasElement, first: number[], { w: W = SHEET.w, h: H = SHEET.h, capacity = 0 }: { w?: number; h?: number; capacity?: number } = {}) {
  const c = canvas.getContext('2d')!;
  const reach = W / 7;
  const n = Math.max(capacity, first.length / 4);
  const home = new Float32Array(n * 2);
  const place = new Float32Array(n * 2);
  const speed = new Float32Array(n * 2);
  const length = new Float32Array(n);
  const goal = new Float32Array(n);
  const tone = new Uint8Array(n);
  const pointer = { x: 0, y: 0, on: false };
  let scale = 1;
  let frame = 0;
  let visible = false;
  let shownAt = 0;

  const aim = (target: number[]) => {
    const count = target.length / 4;
    for (let i = 0; i < n; i++) {
      // Neighbours stay neighbours; spare dashes shrink away onto another one.
      const j = Math.floor((i * count) / n);
      const spare = i > 0 && j === Math.floor(((i - 1) * count) / n);
      home[i * 2] = target[j * 4];
      home[i * 2 + 1] = target[j * 4 + 1];
      goal[i] = spare ? 0 : target[j * 4 + 2];
      tone[i] = target[j * 4 + 3];
    }
  };
  const settle = () => { place.set(home); length.set(goal); speed.fill(0); };

  const paint = (fade: number) => {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.setTransform(scale, 0, 0, scale, 0, 0);
    const paths = new Map<number, Path2D>();
    for (let i = 0; i < n; i++) {
      if (length[i] < 0.15) continue;
      const x = place[i * 2];
      const y = place[i * 2 + 1] + 0.5;
      const column = Math.max(0, Math.min(columns - 1, Math.floor((x / W) * columns)));
      const key = column * 10 + tone[i];
      let path = paths.get(key);
      if (!path) paths.set(key, (path = new Path2D()));
      path.moveTo(x, y);
      path.lineTo(x + length[i], y);
    }
    for (const [key, path] of paths) {
      c.strokeStyle = colours[key].colour;
      c.globalAlpha = colours[key].alpha * fade;
      c.stroke(path);
    }
  };

  const tick = () => {
    frame = 0;
    const age = (performance.now() - shownAt) / 1000;
    let moving = age < 1.5;
    for (let i = 0; i < n; i++) {
      const k = i * 2;
      if (pointer.on) {
        const dx = place[k] - pointer.x;
        const dy = place[k + 1] - pointer.y;
        const far = Math.hypot(dx, dy);
        if (far > 0 && far < reach) {
          const push = (1 - far / reach) * 1.1;
          speed[k] += (dx / far) * push;
          speed[k + 1] += (dy / far) * push;
        }
      }
      for (const a of [k, k + 1]) {
        speed[a] = (speed[a] + (home[a] - place[a]) * 0.045) * 0.84;
        place[a] += speed[a];
        if (Math.abs(speed[a]) > 0.01) moving = true;
      }
      length[i] += (goal[i] - length[i]) * 0.1;
    }
    paint(Math.min(age / 0.9, 1));
    if (moving || pointer.on) wake();
  };
  const wake = () => { if (!frame && visible) frame = requestAnimationFrame(tick); };

  aim(first);
  settle();
  if (!calm) for (let i = 0; i < n * 2; i++) place[i] += (Math.random() - 0.5) * 120;

  const sizer = new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    scale = canvas.width / W;
    if (calm) paint(1);
    else { shownAt ||= performance.now(); wake(); paint(Math.min((performance.now() - shownAt) / 900, 1)); }
  });
  sizer.observe(canvas);

  if (!calm) {
    const sight = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible && !frame) shownAt = Math.max(shownAt, performance.now() - 300);
      visible = entry.isIntersecting;
      wake();
    });
    sight.observe(canvas);
    canvas.addEventListener('pointermove', (event) => {
      const area = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - area.left) / area.width) * W;
      pointer.y = ((event.clientY - area.top) / area.height) * H;
      pointer.on = true;
      wake();
    });
    for (const name of ['pointerleave', 'pointercancel', 'pointerup'] as const)
      canvas.addEventListener(name, () => (pointer.on = false));
  }

  return (target: number[]) => {
    aim(target);
    if (calm) { settle(); paint(1); } else wake();
  };
}
