let faceSize = 170;

let eyeWidth = 38;
let eyeHeight = 30;
let eyeDistance = 38;

let pupilSize = 18;

let mouthWidth = 36;
let mouthHeight = 20;

let cheekSize = 28;
let eyebrowHeight = 155;

function setup() {

	let cnv = createCanvas(400, 400);
	cnv.parent("sketch");

}

function draw() {

	background(0, 0, 238);

	fill(187, 245, 255);
	stroke(0);
	strokeWeight(2);
	ellipse(200, 200, faceSize, faceSize);

	fill(255);
	ellipse(200 - eyeDistance, 185, eyeWidth, eyeHeight);
	ellipse(200 + eyeDistance, 185, eyeWidth, eyeHeight);

	let pupilMoveX = (mouseX - 200) / 40;
	let pupilMoveY = (mouseY - 200) / 60;

	let mouthMoveX = (mouseX - 200) / 90;
	let mouthMoveY = (mouseY - 200) / 120;

	fill(0);
	ellipse(
		200 - eyeDistance + pupilMoveX,
		185 + pupilMoveY,
		pupilSize,
		pupilSize
	);

	ellipse(
		200 + eyeDistance + pupilMoveX,
		185 + pupilMoveY,
		pupilSize,
		pupilSize
	);

	line(
		180 - eyeDistance,
		eyebrowHeight,
		215 - eyeDistance,
		eyebrowHeight
	);

	line(
		185 + eyeDistance,
		eyebrowHeight,
		220 + eyeDistance,
		eyebrowHeight
	);

	noStroke();
	fill(255, 192, 193);

	ellipse(200 - faceSize / 3, 225, cheekSize, cheekSize);

	ellipse(200 + faceSize / 3, 225, cheekSize, cheekSize);

	fill(255, 140, 105);
	stroke(0);
	ellipse(200 + mouthMoveX, 240 + mouthMoveY,
			mouthWidth, mouthHeight);

}

function mousePressed() {

	faceSize = random(160, 230);

	eyeWidth = random(30, 55);
	eyeHeight = random(15, 60);
	eyeDistance = random(35, 50);

	pupilSize = random(8, 24);

	mouthWidth = random(18, 50);
	mouthHeight = random(6, 60);

	cheekSize = random(15, 36);

	eyebrowHeight = random(140, 165);

}
