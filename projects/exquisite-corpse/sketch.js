function setup() {
  let cnv = createCanvas(400, 600);
  cnv.parent("sketch");
  noLoop();
}

function draw() {
  background(255);

  drawPigHead(200, 145, 0.82);
  drawJellyfishBody(200, 245, 1);
  drawRobotLegs(200, 435, 1);
}

function drawPigHead(x, y, s) {
  push();
  translate(x, y);
  scale(s);

  stroke(55, 45, 45);
  strokeWeight(7);
  fill(255, 177, 187);

  triangle(-105, -45, -75, -115, -32, -62);
  triangle(105, -45, 75, -115, 32, -62);

  noStroke();
  fill(242, 125, 140);
  triangle(-88, -52, -73, -91, -48, -60);
  triangle(88, -52, 73, -91, 48, -60);

  stroke(55, 45, 45);
  strokeWeight(7);
  fill(255, 183, 192);
  ellipse(0, 0, 245, 190);

  noStroke();
  fill(45, 38, 38);
  ellipse(-48, -15, 17, 22);
  ellipse(48, -15, 17, 22);

  stroke(55, 45, 45);
  strokeWeight(6);
  fill(245, 136, 151);
  ellipse(0, 35, 92, 62);

  noStroke();
  fill(55, 45, 45);
  ellipse(-20, 35, 12, 22);
  ellipse(20, 35, 12, 22);

  pop();
}

function drawJellyfishBody(x, y, s) {
  push();
  translate(x, y);
  scale(s);

  stroke(31, 91, 190);
  strokeWeight(6);
  fill(38, 126, 235);

  beginShape();

  vertex(-65, -20);
  vertex(65, -20);

  vertex(78, 5);
  vertex(95, 50);

  vertex(72, 67);
  vertex(48, 55);
  vertex(24, 70);
  vertex(0, 57);
  vertex(-24, 70);
  vertex(-48, 55);
  vertex(-72, 67);
  vertex(-95, 50);

  vertex(-78, 5);
  endShape(CLOSE);

  noStroke();
	fill(91, 201, 242);

	ellipse(-55, 23, 17, 45);
	ellipse(-18, 20, 15, 50);
	ellipse(22, 20, 15, 50);
	ellipse(60, 23, 17, 45);

  noFill();

	strokeWeight(8);
	strokeCap(ROUND);

	stroke(142, 75, 225);
	line(-50, 65, -48, 103);

	stroke(74, 157, 239);
	line(-16, 66, -15, 106);

	stroke(142, 75, 225);
	line(18, 65, 22, 106);

	stroke(74, 157, 239);
	line(51, 64, 52, 101);

	pop();
}

function drawRobotLegs(x, y, s) {
  push();
  translate(x, y - 90);
  scale(s);

  stroke(90);
  strokeWeight(5);

  fill(210, 216, 220);
  quad(-72, 10, -18, 10, -27, 74, -68, 70);
  quad(18, 10, 72, 10, 68, 70, 27, 74);

  noStroke();
  fill(57, 201, 228);
  ellipse(-43, 76, 24, 24);
  ellipse(43, 76, 24, 24);

  stroke(95);
  strokeWeight(6);
  line(-43, 82, -43, 99);
  line(43, 82, 43, 99);

  stroke(90);
  strokeWeight(5);
  fill(222, 226, 230);
  quad(-68, 98, -20, 98, -27, 168, -61, 168);
  quad(20, 98, 68, 98, 61, 168, 27, 168);

  noStroke();
  fill(57, 201, 228);
  ellipse(-44, 120, 18, 18);
  ellipse(44, 120, 18, 18);

  stroke(95);
  strokeWeight(6);
  line(-45, 168, -45, 181);
  line(45, 168, 45, 181);

  stroke(90);
  strokeWeight(4);
  fill(255, 207, 52);
  rect(-76, 180, 63, 25, 12);
  rect(13, 180, 63, 25, 12);

  fill(85);
  rect(-84, 194, 28, 9, 4);
  rect(56, 194, 28, 9, 4);

  pop();
}
