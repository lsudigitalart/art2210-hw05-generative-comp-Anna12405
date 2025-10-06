
let seed;
let cols = 6;
let rows = 4;

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(RADIANS);
  rectMode(CENTER);
  stroke(0);
  fill(0);
  pixelDensity(1);
  noLoop();
  initSketch();
}

function initSketch() {
  seed = floor(random(1e6));
  randomSeed(seed);
  noiseSeed(seed);

  cols = int(random(2, 4));
  rows = int(random(3, 5));

  redraw();
}

function draw() {
  background(245);

  const margin = min(width, height) * 0.06;
  const areaW = width - margin * 2;
  const areaH = height - margin * 2;
  const cellW = areaW / cols;
  const cellH = areaH / rows;

  push();
  translate(margin, margin);

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      push();
      translate((i + 0.5) * cellW, (j + 0.5) * cellH);

      const px = (random() - 0.5) * cellW * 0.05;
      const py = (random() - 0.5) * cellH * 0.05;
      translate(px, py);

      const a = map(random(), 0, 1, -PI / 4, PI / 4);
      rotate(a);

      const s = map(random(), 0, 1, 0.7, 1.2);
      scale(s);

      const greyStroke = int(random(20, 70));
      stroke(greyStroke);
      strokeWeight(floor(random(1, 3)) + 1);
      const len = min(cellW, cellH) * 0.7;
      line(-len / 2, 0, len / 2, 0);

      noStroke();
      fill(int(random(15, 40)));
      ellipse(len / 2 - 6, 0, 6, 6);

      const choice = floor(random(0, 3));
      if (choice === 0) {
        stroke(int(random(30, 80)));
        strokeWeight(1);
        const px2 = 0;
        const py2 = -len * 0.18;
        line(px2, py2 - 6, px2, py2 + 6);
      } else if (choice === 1) {
        noStroke();
        fill(int(random(20, 70)));
        const rw = len * 0.12;
        const rh = len * 0.12;
        rect(-len / 4, 0, rw, rh);
      } else {
        stroke(int(random(30, 70)));
        strokeWeight(1);
        const ox = len / 3;
        const oy = 0;
        const s2 = 6;
        line(ox - s2 / 2, oy - s2 / 2, ox + s2 / 2, oy + s2 / 2);
        line(ox - s2 / 2, oy + s2 / 2, ox + s2 / 2, oy - s2 / 2);
      }

      pop();
    }
  }

  pop();

  noStroke();
  fill(90);
  textSize(12);
  textAlign(RIGHT, BOTTOM);
  text('Lewitt-inspired — grayscale — click to regenerate', width - 10, height - 6);
}

function mousePressed() {
  initSketch();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  redraw();
}
