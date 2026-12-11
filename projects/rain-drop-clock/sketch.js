let drops = [];

function setup() {
	let cnv = createCanvas(600, 600);
	cnv.parent("sketch");

	for (let i = 0; i < 45; i++) {
    drops.push({
      x: random(width),
      y: random(-600, 0),
      speed: random(3, 7)
    });
  }
}

function draw() {
  background(232, 235, 237);

  let elapsed = millis() % 60000;

  let waterTop = map(elapsed, 0, 60000, 560, 200);

  noStroke();
  fill(130, 170, 190);
  rect(0, waterTop, width, height - waterTop);

  stroke(90, 125, 145);
  strokeWeight(2);

  for (let i = 0; i < drops.length; i++) {
    let drop = drops[i];

    if (drop.y < waterTop) {
      line(drop.x, drop.y, drop.x - 4, drop.y + 14);
    }

    drop.y += drop.speed;

	  if (drop.y > waterTop) {
		  drop.y = random(-100, -10);
		  drop.x = random(width);
    }
  }
}
