let colors = [
  [255, 32, 150],
  [198, 255, 30],
  [0, 224, 255],
  [150, 90, 255]
];

let dots = [];

let rippleX = 0;
let rippleY = 0;
let rippleSize = 0;
let rippleOn = false;

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.id("paint");
}

function draw() {
  clear();

  let speed = dist(mouseX, mouseY, pmouseX, pmouseY);

  if (speed > 0 && speed < 150) {
    dots.push({
      x: mouseX,
      y: mouseY,
      size: constrain(20 + speed * 2, 20, 80),
      color: random(colors),
      alpha: 90
    });
  }

  noStroke();
  for (let i = dots.length - 1; i >= 0; i--) {
    let d = dots[i];
    fill(d.color[0], d.color[1], d.color[2], d.alpha);
    circle(d.x, d.y, d.size);

    d.alpha = d.alpha - 2;
    if (d.alpha <= 0) {
      dots.splice(i, 1);
    }
  }

  if (rippleOn == true) {
    noFill();
    strokeWeight(3);

    for (let i = 0; i < 6; i += 1) {
      let currentSize = rippleSize - i * 40;

      if (currentSize > 0) {
        let c = colors[i % 4];
        stroke(c[0], c[1], c[2], 160);
        circle(rippleX, rippleY, currentSize);
      }
    }

    rippleSize = rippleSize + 6;

    if (rippleSize > 420) {
      rippleOn = false;
    }
  }
}

function mousePressed() {
  rippleX = mouseX;
  rippleY = mouseY;
  rippleSize = 0;
  rippleOn = true;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
