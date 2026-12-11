let colors = [];

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.id("paint");
  noStroke();
  colors.push(color(255, 32, 150, 90));
  colors.push(color(198, 255, 30, 90));
  colors.push(color(0, 224, 255, 90));
  colors.push(color(150, 90, 255, 90));
}

function draw() {
  erase(20);
  rect(0, 0, width, height);
  noErase();

  let speed = dist(mouseX, mouseY, pmouseX, pmouseY);
  if (speed > 0) {
    fill(random(colors));
    circle(mouseX, mouseY, 20 + speed * 2);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
