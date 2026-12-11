let apps = [
  { name: "WeChat", color: "#F2C14E" },
  { name: "ChatGPT", color: "#8D7AE6" },
  { name: "Photos", color: "#52B7A5" },
  { name: "rednote", color: "#E85D75" },
  { name: "Google Maps", color: "#5B8DEF" },
  { name: "Instagram", color: "#D878B5" }
];

let days = [
  { date: "OCT 15", time: [138, 4, 7, 38, 9, 44] },
  { date: "OCT 16", time: [192, 54, null, 42, 3, 24] },
  { date: "OCT 17", time: [226, 18, 10, 23, 6, 8] },
  { date: "OCT 18", time: [117, 140, null, null, 23, 7] },
  { date: "OCT 19", time: [257, 36, 36, 86, 7, null] },
  { date: "OCT 20", time: [280, 15, 69, 38, 9, null] },
  { date: "OCT 21", time: [157, 52, null, 30, null, null] },
  { date: "OCT 22", time: [240, 7, 9, 22, 37, 36] }
];

let dayIndex = 0;
let marks = [];

function setup() {
  let cnv = createCanvas(760, 660);
  cnv.parent("sketch");
  textFont("sans-serif");
  makeMarks();
}

function draw() {
  background("#17191D");

  fill("#F3EBDD");
  noStroke();
  textAlign(LEFT);
  textSize(25);
  text("TIME, BURNING", 40, 43);

  fill("#AAA39A");
  textSize(13);
  text("A portrait of where my attention went", 40, 66);

  fill("#F3EBDD");
  textAlign(RIGHT);
  textSize(16);
  text(days[dayIndex].date, width - 40, 48);

  for (let i = 0; i < apps.length; i++) {
    let col = i % 3;
    let row = floor(i / 3);
    let x = 40 + col * 230;
    let y = 105 + row * 245;

    drawPaper(x, y, i);
  }

  drawBurnMarks();

  fill("#AAA39A");
  textAlign(LEFT);
  textSize(12);
  text("Click anywhere to move through the week", 40, 635);
}

function drawPaper(x, y, appIndex) {
  let app = apps[appIndex];

  noStroke();
  fill("#E7DDCB");
  rect(x, y, 205, 190, 3);

  noFill();
  stroke("#251B18");
  strokeWeight(13);
  rect(x + 6, y + 6, 193, 178, 5);

  let flicker = sin(frameCount * 0.12 + appIndex) * 1.3;
  stroke("#E95432");
  strokeWeight(4 + flicker);
  rect(x + 9, y + 9, 187, 172, 5);

  stroke(app.color);
  strokeWeight(2);
  rect(x + 22, y + 22, 161, 146, 3);

  noStroke();
  fill("#2B2825");
  textAlign(LEFT);
  textSize(14);
  text(app.name, x + 16, y + 31);
}

function makeMarks() {
  marks = [];
  randomSeed(dayIndex + 100);

  for (let appIndex = 0; appIndex < apps.length; appIndex++) {
    let minutes = days[dayIndex].time[appIndex];

    let col = appIndex % 3;
    let row = floor(appIndex / 3);
    let x = 40 + col * 230;
    let y = 105 + row * 245;

    let amount;
    if (minutes === null) {
      amount = 12;
    } else {
      amount = 8 + floor(minutes / 7);
    }

    for (let j = 0; j < amount; j++) {
      marks.push({
        x: random(x + 18, x + 187),
        y: random(y + 18, y + 172),
        size: random(3, 13),
        color: apps[appIndex].color,
        phase: random(1000)
      });
    }
  }
}

function drawBurnMarks() {
  noStroke();

  for (let i = 0; i < marks.length; i++) {
    let m = marks[i];
    let pulse = (sin(frameCount * 0.09 + m.phase) + 1) / 2;

    fill(35, 23, 18, 155);
    ellipse(m.x, m.y, m.size + 5, m.size + 5);

    fill(238, 65 + pulse * 70, 28, 120 + pulse * 100);
    ellipse(m.x, m.y, m.size * 0.7, m.size * 0.7);

    fill(m.color);
    ellipse(m.x, m.y, 2.5, 2.5);
  }
}

function mousePressed() {
  dayIndex = (dayIndex + 1) % days.length;
  makeMarks();
}
