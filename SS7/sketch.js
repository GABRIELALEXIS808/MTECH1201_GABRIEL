//  Gabriel Alexis 
//Title:Bouncing balls watching balls move around the screen

//creating the 3 balls
let ball1;
let ball2;
let ball3;

let balls = [];
//Class for Balls
class Ball {
constructor(x, y, color) {
  this.x = x;
  this.y = y;
  this.color = color;
}
//move the ball
move() {
  this.x= this.x +2
}

//show the ball
show(){
  fill (this.color);
  ellipse(this.x, this.y, 40,40);
}
}


function setup(){
  createCanvas(500,400);
  
  ball1=new Ball(50,100, "green");
  ball2=new Ball(50,200, "blue");
  ball3=new Ball(50,300, "red");
  balls.push(ball1);
   balls.push(ball2);
 balls.push(ball3);
    
}

function draw (){
  background(200);
  for (let i = 0; i < 3; i++) {
    balls[i].show();
    balls[i].move();
  }
}