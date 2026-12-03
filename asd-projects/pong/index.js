/* global $, sessionStorage */

$(document).ready(runProgram); // wait for the HTML / CSS elements of the page to fully load, then execute runProgram()
  
function runProgram(){
  ////////////////////////////////////////////////////////////////////////////////
  //////////////////////////// SETUP /////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // Constant Variables
  const FRAME_RATE = 60;
  const FRAMES_PER_SECOND_INTERVAL = 1000 / FRAME_RATE;
  const BOARD_WIDTH = $("#board").width(); //right side of the board
  const BOARD_HEIGHT = $("#board").height(); //bottom of the board
  const TOP_BOARD = 0; //top side of the board
  const LEFT_BOARD = 0; //left side of the board

  // Game Item Objects
  var pong = Pong("#pong");
  var leftPaddle = Paddle("#leftPaddle");
  var rightPaddle = Paddle("#rightPaddle");

  // one-time setup
  let interval = setInterval(newFrame, FRAMES_PER_SECOND_INTERVAL);   // execute newFrame every 0.0166 seconds (60 Frames per second)
  $(document).on('eventType', handleEvent);                          // change 'eventType' to the type of event you want to handle
  startBall();

  ////////////////////////////////////////////////////////////////////////////////
  ///////////////////////// CORE LOGIC ///////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  $(document).on('keydown', handleKeyDown);
  $(document).on('keyup', handleKeyUp);

  function update() {
    moveGameObjects();
    redrawGameObjects();
    detectWallCollisions(pong);
  }

  /* 
  On each "tick" of the timer, a new frame is dynamically drawn using JavaScript
  by calling this function and executing the code inside.
  */
  function newFrame() {
    update();

  }
  
  /* 
  Called in response to events.
  */
  function handleEvent(event) {

  }

  ////////////////////////////////////////////////////////////////////////////////
  ////////////////////////// HELPER FUNCTIONS ////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  //This function is used to simplify making objects 
  // for variables using css values and jquery
  function Pong(id) {
    var pongInstance = {};
    pongInstance.id = id;
    pongInstance.width = $(id).width();
    pongInstance.height = $(id).height();
    pongInstance.x = parseFloat($(id).css("left"));
    pongInstance.y = parseFloat($(id).css("top"));
    pongInstance.speedX;
    pongInstance.speedY;
    pongInstance.bottom = pongInstance.y + pongInstance.height;
    pongInstance.rightSide = pongInstance.x + pongInstance.width;
    pongInstance.startingPosition = pongInstance.x;
    return pongInstance;
  }

  // This function is used to simplify making objects 
  // for variables using css values and jquery
  function Paddle(id) {
    var paddleInstance = {};
    paddleInstance.id = id;
    paddleInstance.width = $(id).width();
    paddleInstance.height = $(id).height();
    paddleInstance.x = parseFloat($(id).css('left'));
    paddleInstance.y = parseFloat($(id).css('top'));
    paddleInstance.speedX = 0;
    paddleInstance.speedY = 0;
    paddleInstance.bottom = paddleInstance.y + paddleInstance.height;
    paddleInstance.rightSide = paddleInstance.x + paddleInstance.width;
    paddleInstance.startingPosition = paddleInstance.x;
    return paddleInstance;
  }

  // This function creates random values for the speedX and speedY of the pong so that when
  // the game starts, the pong is always going a different speed and in a different direction.
  // To change the speed, change the values being added in pong.speedX and pong.speedY 
  // The first digit will be the fastest it can go and the second is the slowest
  function startBall() {
    //pong.x = parseFloat($("#pong").css("left"));
   // pong.y = parseFloat($("#pong").css("top"));
    pong.speedX = (Math.random() * 8 + 3) * (Math.random() > 0.5 ? -1 : 1);
    pong.speedY = (Math.random() * 5 + 1) * (Math.random() < 0.5 ? -1 : 1);
  }

  // This function updates the y value of both paddles using
  // the speed
  function moveGameObjects() {
    leftPaddle.y += leftPaddle.speedY;
    leftPaddle.x += leftPaddle.speedX;
    rightPaddle.y += rightPaddle.speedY;
    rightPaddle.x += rightPaddle.speedX;
    pong.y += pong.speedY;
    pong.x += pong.speedX;
  }

  // This function uses jquery to allow CSS elements(paddles and pong) to move
  function redrawGameObjects() {
    $("#leftPaddle").css('top', leftPaddle.y);
    $("#leftPaddle").css('left', leftPaddle.x);
    $("#rightPaddle").css('top', rightPaddle.y);
    $("#rightPaddle").css('left', rightPaddle.x);
    $("#pong").css('top', pong.y);
    $("#pong").css('left', pong.x)
  }

  // width = right, height = bottom
  // This function uses the x, y, bottom, and right sides of a gameObject to bounce
  // it off of whatever wall it hits by changing the speedX and speedY
  function detectWallCollisions(gameObject) {
    if (gameObject.x < LEFT_BOARD || gameObject.rightSide > BOARD_WIDTH) {
      resetBall();
    }
    if (gameObject.y < TOP_BOARD || gameObject.bottom > BOARD_HEIGHT) {
      gameObject.y -= gameObject.speedY;
      gameObject.speedY *= -1;
    }
  }

  // This function causes the ball to reset back to the middle of the board and move in a 
  // random direction if the ball passes the left or right border(player misses the ball).
  function resetBall() {
    // Puts ball back in middle of board
    pong.x = BOARD_WIDTH / 2;
    pong.y = BOARD_HEIGHT / 2;
    // Reused code to randomize speed and direction of pong after it resets
    pong.speedX = (Math.random() * 8 + 3) * (Math.random() > 0.5 ? -1 : 1);
    pong.speedY = (Math.random() * 5 + 1) * (Math.random() < 0.5 ? -1 : 1);
  }


  // This function uses keyboard events to move the left and right 
  // paddles up and down
  function handleKeyDown(event) {
    if (event.key === "w") {
      leftPaddle.speedY = -5;
      console.log("w pressed");
    }
    if (event.key === "s") {
      leftPaddle.speedY = 5;
      console.log("s pressed");
    }
    if (event.key === "ArrowUp") {
      rightPaddle.speedY = -5;
      console.log("upArrow pressed");
    }
    if (event.key === "ArrowDown") {
      rightPaddle.speedY = 5;
      console.log("downArrow pressed");
    }
  }

  // This function uses keyboard events to stop the movement of the paddle
  // when a specific key is no longer pressed
  function handleKeyUp(event) {
    if (event.key === "w" || event.key === "s") {
      leftPaddle.speedY = 0;
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      rightPaddle.speedY = 0;
    }
  }
  

  function endGame() {
    // stop the interval timer
    clearInterval(interval);

    // turn off event handlers
    $(document).off();
  }
  
}
