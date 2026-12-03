/* global $, sessionStorage */

$(document).ready(runProgram); // wait for the HTML / CSS elements of the page to fully load, then execute runProgram()
  
function runProgram(){
  ////////////////////////////////////////////////////////////////////////////////
  //////////////////////////// SETUP /////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // Constant Variables
  const FRAME_RATE = 60;
  const FRAMES_PER_SECOND_INTERVAL = 1000 / FRAME_RATE;
  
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
    pongInstance.speedX = 0;
    pongInstance.speedY = 0;
    pongInstance.bottom = pongInstance.height + pongInstance.y;
    pongInstance.rightSide = pongInstance.width + pongInstance.x;
    return pongInstance;
  }

  // This function is used to simplify making objects 
  // for variables using css values and jquery
  function Paddle(id) {
    var paddleInstance = {};
    paddleInstance.id = id;
    paddleInstance.width = $(id).width();
    paddleInstance.height = $(id).height();
    paddleInstance.x;
    paddleInstance.y;
    paddleInstance.speedX;
    paddleInstance.speedY;
    paddleInstance.bottom = paddleInstance.height + paddleInstance.y;
    paddleInstance.rightSide = paddleInstance.width + paddleInstance.x;
    return paddleInstance;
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

  // This function uses jquery to allow CSS elements(paddles) to move
  function redrawGameObjects() {
    $("#leftPaddle").css('top', leftPaddle.y);
    $("#leftPaddle").css('left', leftPaddle.x);
    $("#rightPaddle").css('top', rightPaddle.y);
    $("#rightPaddle").css('left', rightPaddle.x);
    $("#pong").css('top', pong.y);
    $("#pong").css('left', pong.x)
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
  
  
  function startBall() {
    pong.x = parseFloat($("#pong").css("left"));
    pong.y = parseFloat($("#pong").css("top"));
    pong.speedX = (Math.random() * 8 + 3) * (Math.random() > 0.5 ? -1 : 1);
    pong.speedY = (Math.random() * 5 + 1) * (Math.random() < 0.5 ? -1 : 1);
  }
  

  function endGame() {
    // stop the interval timer
    clearInterval(interval);

    // turn off event handlers
    $(document).off();
  }
  
}
