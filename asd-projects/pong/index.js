/* global $, sessionStorage */

$(document).ready(runProgram); // wait for the HTML / CSS elements of the page to fully load, then execute runProgram()
  
function runProgram(){
  ////////////////////////////////////////////////////////////////////////////////
  //////////////////////////// SETUP /////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // Constant Variables
  const FRAME_RATE = 60;
  const FRAMES_PER_SECOND_INTERVAL = 1000 / FRAME_RATE;
  const BOARD_WIDTH = $("#board").width(); // right side of the board
  const BOARD_HEIGHT = $("#board").height(); // bottom of the board
  const TOP_BOARD = 0; // top side of the board
  const LEFT_BOARD = 0; // left side of the board
  const FPS = 25;
  const initialDelay = 3000;

  // Game Item Objects
  var pong = Pong("#pong");
  var leftPaddle = Paddle("#leftPaddle");
  var rightPaddle = Paddle("#rightPaddle");
  var leftScoreElement = $("#scoreLeft");
  var rightScoreElement = $("#scoreRight");
  var leftScore = 0;
  var rightScore = 0;

  // one-time setup
  let interval = setInterval(newFrame, FRAMES_PER_SECOND_INTERVAL);   // execute newFrame every 0.0166 seconds (60 Frames per second)
  $(document).on('eventType', handleEvent);                          // change 'eventType' to the type of event you want to handle
  startProgram()
  startBall();

  ////////////////////////////////////////////////////////////////////////////////
  ///////////////////////// CORE LOGIC ///////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  $(document).on('keydown', handleKeyDown);
  $(document).on('keyup', handleKeyUp);

  // This function calls all the functions needed to change the css and make everything move
  function update() {
    moveGameObjects();
    redrawGameObjects();

  }

  /* 
  On each "tick" of the timer, a new frame is dynamically drawn using JavaScript
  by calling this function and executing the code inside.
  */
  function newFrame() {
    pongCollisions();
    paddleCollisions(leftPaddle);
    paddleCollisions(rightPaddle);
  }
  
  /* 
  Called in response to events.
  */
  function handleEvent(event) {
  }

  ////////////////////////////////////////////////////////////////////////////////
  ////////////////////////// HELPER FUNCTIONS ////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // This function creates a 3 second countdown before the program starts to 
  // ensure both players are ready using css and jquery
  function startProgram() {
    var $countdown = $("<div>").attr("id", "countdown-timer").css({
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      color: "white",
      "font-weight": "bold",
      "font-size": "5em",
      "text-align": "center",
      "z-index": 9999,
      "pointer-events": "none",
      width: "100%",
    });
    $countdown.appendTo("#board");

    var countdownSeconds = initialDelay / 1000;
    $countdown.text("Starting in: " + countdownSeconds);

    var countdownInterval = setInterval(function () {
      countdownSeconds--;
      if (countdownSeconds > 0) {
        $countdown.text("Starting in: " + countdownSeconds);
      } else {
        clearInterval(countdownInterval);
      }
    }, 1000);

    setTimeout(startInterval, initialDelay);

    function startInterval() {
      setInterval(update, 525 / FPS);
      $countdown.remove();
    }
  }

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
    //pongInstance.bottom = pongInstance.y + pongInstance.height;
    //pongInstance.rightSide = pongInstance.x + pongInstance.width;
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
    //paddleInstance.bottom = paddleInstance.y + paddleInstance.height;
    //paddleInstance.rightSide = paddleInstance.x + paddleInstance.width;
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
    pong.speedX = (Math.random() * 4 + 4) * (Math.random() > 0.5 ? -1 : 1);
    pong.speedY = (Math.random() * 2 + 2) * (Math.random() < 0.5 ? -1 : 1);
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

  // This function bounces the pong off of the bottom and top borders by changing the speed
  // and makes the pong reset in the middle of the board if it hits the left and right border
  // (player misses the pong) by calling the resetBall function and adds 1 to the opposite
  // players score(hits left wall = right player score goes up)
  function pongCollisions() {
    if (pong.x < LEFT_BOARD) { 
      resetBall();
      rightScore++
      rightScoreElement.text("Right Player Score: " + rightScore);
    }
    if (pong.x + pong.width > BOARD_WIDTH) { // pong.x + pong.width = rightSide of pong
      resetBall();
      leftScore++;
      leftScoreElement.text("Left Player Score: " + leftScore);
    }
    if (pong.y < TOP_BOARD || pong.y + pong.height > BOARD_HEIGHT) { //pong.y + pong.height = bottom of pong
      pong.y -= pong.speedY;
      pong.speedY *= -1;
    }
    // Code so that the pong will bounce off of the paddles and update the score when a certain
    // paddle is hit
    if (pong.x <= leftPaddle.x + leftPaddle.width //paddle.x + paddle.width = right side of paddle
          && pong.y + pong.height <= leftPaddle.y + leftPaddle.height //paddle.y + paddle.height = bottom of paddle
          && pong.y >= leftPaddle.y) {
        pong.x -= pong.speedX;
        pong.speedX *= -1;
        
    }
    if (pong.x + pong.width >= rightPaddle.x 
          && pong.y + pong.height <= rightPaddle.y + rightPaddle.height
          && pong.y >= rightPaddle.y) {
        pong.x -= pong.speedX;
        pong.speedX *= -1;
    }
  }

  // This function makes sure the paddles cannot leave the border(top and bottom) by changing 
  // their y position
  function paddleCollisions(paddle) {
    if (paddle.y < TOP_BOARD) {
      paddle.y = TOP_BOARD;
    }
    if (paddle.y + paddle.height > BOARD_HEIGHT) { //paddle.y + paddle.height = bottom of the paddle
      paddle.y = BOARD_HEIGHT - paddle.height;
    }
  }

  // This function causes the ball to reset back to the middle of the board and move in a 
  // random direction if the ball passes the left or right border(player misses the ball).
  function resetBall() {
    // Puts ball back in middle of board
    pong.x = BOARD_WIDTH / 2;
    pong.y = BOARD_HEIGHT / 2;
    // Reused code to randomize speed and direction of pong after it resets
    pong.speedX = (Math.random() * 4 + 4) * (Math.random() > 0.5 ? -1 : 1);
    pong.speedY = (Math.random() * 2 + 2) * (Math.random() < 0.5 ? -1 : 1);
  }


  // This function uses keyboard events to move the left and right 
  // paddles up and down
  function handleKeyDown(event) {
    if (event.key === "w") {
      leftPaddle.speedY = -6;
      console.log("w pressed");
    }
    if (event.key === "s") {
      leftPaddle.speedY = 6;
      console.log("s pressed");
    }
    if (event.key === "ArrowUp") {
      rightPaddle.speedY = -6;
      console.log("upArrow pressed");
    }
    if (event.key === "ArrowDown") {
      rightPaddle.speedY = 6;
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




/* 
TODO: 
DONE - Fix the bottom and right borders so the ball cannot go past/bounces off (instead of making a variable
       for this step I had to write it as element.x + element.height/element.width for both pong and paddle)
DONE - Make code so paddles cannot go past top and bottom border - seperate function from pong bc it glitches
DONE - From line 212 the top border works so paddles cannot go past
DONE - Add to pongCollisions function so the pong will bounce off of the paddles
DONE - Make a score: started- Made the css and code so if a paddle misses and the pong hits
                       the wall, the other players score goes up by 1.
                       CODE FOR UPDATING VALUE: 
                       leftScore++;
                       leftScoreElement.text("Left Paddle Score: " + leftScore);
                      rightScore++
                      rightScoreElement.text("Right Paddle Score: " + rightScore);
2.Make code so that is any players score = 3, the game ends/resets
3.Look at code for the 'eventType' and see what to change it to
DONE - Make start timer that counts down from 5 -started
    created an initialDelay constant variable: line 18
    created a FPS constant variable: line 17
    created a startProgram function and used code from debugger- line 71
    called startProgram(); on line 32
    changed text from red to white
    changed some things so that the game will not start until the 
    countdown is finsihed(moved update funtion call)
    made the countdown start at 3 instead of 1(changed initalDelay)


*/

/*
CHANGES: 
Added a scoreboard and scoreboardName element to the html and css
Changed detectWallCollisions(deleted) to pongCollisions(made new function)
Commented out bottom and rightSide for both paddle and pong in Pong and Paddle make object function
When doing collisions in both functions: added element x and element height/width
Inside startBall function: commented out x and y values bc the Pong function already declared that
Inside Pong function the speedX and speedY are declared but have no value bc it is later assigned in the startBall function
Made new function to detect is the paddles go past top and bottom border
Commented out detectWallCollisions function calls in update function
Deleted detectWallCollisions but kept comments and said where it was in comments
Called two new functions stated on lines 215 and 216 in update function(two for the paddleCollisions function(left and right paddle))
Old code:
  function detectWallCollisions(gameObject) {
    if (gameObject.x < LEFT_BOARD || gameObject.rightSide > BOARD_WIDTH) {
      resetBall();
    }
    if (gameObject.y < TOP_BOARD || gameObject.bottom > BOARD_HEIGHT) {
      gameObject.y -= gameObject.speedY;
      gameObject.speedY *= -1;
    }
  }


*/