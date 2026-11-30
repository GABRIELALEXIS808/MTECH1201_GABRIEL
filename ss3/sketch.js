
let basketX = 200;
let starX = 100;
let starY = 0;
let score = 0;
let lives = 3;
let speed = 3;

function setup() {
  createCanvas(400, 400);
  starX = random(20, 380);
}

function draw() {
  background(20, 20, 50);

  // Display score and lives
  fill(255);
  textSize(18);
  text("Score: " + score, 10, 25);
  text("Lives: " + lives, 310, 25);

  // Draw basket
  fill(255, 150, 0);
  rect(basketX, 350, 60, 20);

  // Move basket with mouse
  basketX = mouseX - 30;

  // Draw falling star
  fill(255, 255, 0);
  ellipse(starX, starY, 20, 20);

  // Make star fall
  starY = starY + speed;

  // Check if basket catches star
  if (starY > 340 && starX > basketX && starX < basketX + 60) {
    score = score + 1;
    starY = 0;
    starX = random(20, 380);
  }
  else if (starY > 400) {
    lives = lives - 1;
    starY = 0;
    starX = random(20, 380);
  }
  else {
    // Star keeps falling
  }

  // Increase difficulty
  if (score > 5) {
    speed = 4;
  }
  else if (score > 10) {
    speed = 5;
  }
  else {
    speed = 3;
  }

  // Game over
  if (lives <= 0) {
    background(0);
    fill(255);
    textSize(30);
    text("GAME OVER", 100, 180);
    textSize(18);
    text("Final Score: " + score, 130, 220);
    noLoop();
  }
}
