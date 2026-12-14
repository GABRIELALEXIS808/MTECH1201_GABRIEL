//GABRIEL Alexis
//FINAL CODE
let basketX=200;
let score= 0;
let stars =[];
let GameOver = false;

function setup(){
  createCanvas(400,400);
}

function draw() {
  background(25,25,55);
  //Create the 5 stars
for (let i =0; i< 5; i++) { stars.push(new stars());
}

//show score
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
fill (200,100,50);
rect(basketX,350,60,25);

for(let i = 0; i < stars.length; i++) {
  stars[i].move();
  stars[i].show();
}


  
}



