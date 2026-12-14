//GABRIEL Alexis
//FINAL CODE

let basketX=200;
let score= 0;
let stars = [];
let gameOver = false;

function setup(){
  createCanvas(800,800);
  for(let i =0; i < 5; i++) {
    stars.push (new Star());
  }
}

function draw() {
  background(25,25,55);


//show score  of the game
fill(255);
textSize(18);
text("Score: " + score, 15,25);

if (gameOver == false) {

  if(keyIsDown(LEFT_ARROW)){
    basketX = basketX-5;
  }
  if(keyIsDown(RIGHT_ARROW)) {
    basketX = basketX + 5;
  }
}

//keeping the basket in the screen
basketX = constrain(basketX, 0, 340);

//Drawing the basket
fill (200,00,50);
rect(basketX,600,60,25);


//DRAW and move stars
for(let i = 0; i < stars.length; i++) {
  stars[i].move();
  stars[i].show();

  //check if basket catches stars
  if(
    stars[i].y > 340 &&
    stars[i].y < 375 &&
    stars[i].x > basketX &&
    stars[i].x < basketX + 100
  ) {
    score++;
    stars[i] = new Star();
  
  }

  //check if star missed the basket 
  if(stars[i].y > 400){
    stars[i]=new Star();
  }

if (score >= 25) {
  restartGame();
}
  

}
}

class Star {
  constructor() {
    this.x = random (20,380);
    this.y = random (20, 80);
    this.size = 15;
  }
  show() {
    fill(255, 255, 0);
    ellipse (this.x, this.y, 20, 20);
  }
  move(){
    this.y = this.y +2;
  }
 }

function restartGame(){
  background(200);
  score= 0;
  basketX = 200;
  gameOver = false;
  stars =[];
  textSize ("you win")

  for(let i = 0; i < 5; i++) {
    stars.push (new Star());
  }
}

  function keyPressed() {
    if (key == ' ' && gameOver == true){
      restartGame();
    }  
}


