/* Grey drawings on a transparent 170 × 189 sheet. Lighter greys become longer, brighter dashes. */
type Draw = (c: CanvasRenderingContext2D) => void;

const box = (c: CanvasRenderingContext2D, shade: number, x: number, y: number, w: number, h: number, r = 0) => {
  c.fillStyle = `rgb(${shade},${shade},${shade})`;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
};
const shape = (c: CanvasRenderingContext2D, shade: number, path: string) => {
  c.fillStyle = `rgb(${shade},${shade},${shade})`;
  c.fill(new Path2D(path));
};

const plane: Draw = (c) => {
  c.translate(85, 94);
  c.rotate(0.62);
  // wings, tailplane, engines, fuselage: the left side catches the light
  shape(c, 170, 'M-8-16-82 34v13L-8 24z');
  shape(c, 95, 'M8-16 82 34v13L8 24z');
  shape(c, 170, 'M-5 58-32 77v9l27-8z');
  shape(c, 95, 'M5 58 32 77v9L5 78z');
  box(c, 235, -42, -4, 9, 22, 4);
  box(c, 150, 33, -4, 9, 22, 4);
  shape(c, 245, 'M0-92c-7 6-11 18-11 32v108c0 16 6 32 11 42z');
  shape(c, 135, 'M0-92c7 6 11 18 11 32v108c0 16-6 32-11 42z');
  shape(c, 20, 'M-7-70c4-4 10-4 14 0l-1 6c-4-3-8-3-12 0z');
};

const hotel: Draw = (c) => {
  shape(c, 120, 'M22 44 96 20v158H22z');
  shape(c, 60, 'M96 20l52 30v128H96z');
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 4; col++) {
      const top = 52 + row * 17 - col * 3.4;
      box(c, (row * 3 + col * 5) % 4 === 0 ? 40 : 255, 29 + col * 16.5, top, 10, 9);
    }
    for (let col = 0; col < 3; col++) box(c, (row + col * 2) % 3 ? 190 : 20, 103 + col * 15, 46 + row * 17 + col * 5, 8, 9);
  }
  box(c, 255, 46, 164, 26, 14);
  box(c, 200, 8, 178, 154, 5);
};

const rig: Draw = (c) => {
  // open frame
  for (const x of [8, 156]) box(c, 150, x, 18, 6, 156);
  for (const y of [18, 96, 168]) box(c, 150, 8, y, 154, 6);
  for (const y of [32, 110]) {
    for (const x of [20, 66, 112]) {
      box(c, 90, x, y, 38, 54, 3);
      for (const fan of [15, 39]) {
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(x + 19, y + fan, 10.5, 0, 7);
        c.fill();
        c.fillStyle = '#111';
        c.beginPath();
        c.arc(x + 19, y + fan, 4, 0, 7);
        c.fill();
      }
    }
  }
};

const phone: Draw = (c) => {
  c.translate(85, 94);
  c.rotate(-0.12);
  box(c, 220, -46, -88, 92, 176, 14);
  box(c, 45, -40, -76, 80, 152, 6);
  box(c, 255, -32, -66, 64, 44, 4);
  for (const y of [-12, 24]) for (const x of [-32, 3]) box(c, 165, x, y, 29, 28, 4);
  box(c, 255, -32, 60, 64, 10, 4);
};

export const shapes: Record<string, Draw> = { plane, hotel, rig, phone };
