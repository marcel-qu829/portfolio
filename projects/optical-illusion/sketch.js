let rippleX = 300;
let rippleY = 300;
let rippleSize = 0;
let rippleOn = false;

let bubbleSize = 20;
let bubbleGrowing = true;

function setup(){
	let cnv = createCanvas(600, 600);
	cnv.parent("sketch");
}

function draw(){
	background(10, 45, 65);

	if (bubbleGrowing == true){
		bubbleSize = bubbleSize + 0.20;
	}
	else{
		bubbleSize = bubbleSize - 0.20;
	}

	if (bubbleSize > 40){
		bubbleGrowing = false;
	}
	else if (bubbleSize < 20){
		bubbleGrowing = true;
	}

	noFill();
	stroke(120, 220, 255);

	for(let x = 60; x < 600; x += 120){
		for (let y = 60; y < 600; y += 120){
			ellipse(x, y, bubbleSize, bubbleSize);
		}
	}

	if (rippleOn == true){
		noFill();
		stroke(170, 240, 255);

		for (let i = 0; i < 6; i += 1){
			let currentSize = rippleSize - i * 40;

			if (currentSize > 0){
				ellipse(rippleX, rippleY,
						currentSize, currentSize);
			}
		}

		rippleSize = rippleSize + 3;

		if (rippleSize > 210){
			rippleOn = false;
		}
	}

		else{
			rippleSize = 0;
		}
}

	function mousePressed(){
		rippleX = mouseX;
		rippleY = mouseY;
		rippleSize = 0;
		rippleOn = true;
	}
