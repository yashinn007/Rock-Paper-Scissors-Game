let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


const randomComp = () =>{
   let arr = ["rock", "paper", "scissors"];
   let randomIdx = Math.floor(Math.random()*3);
   return arr[randomIdx];
};


const drawGame = () =>{
msg.innerHTML = "Game was draw";
msg.style.backgroundColor = "rgb(27, 7, 71)";
};

const showWinner = (userWin, userChoice, compChoice ) => {
  if(userWin){
    userScore++;
    userScorePara.innerHTML = userScore;
    msg.innerHTML = `You win. ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerHTML = compScore;
    msg.innerHTML = `You lose. ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};


const playGame = (userChoice)=>{ 
 //randomChoice.
 const compChoice = randomComp();
 //logic.


  if (userChoice === compChoice){
    //draw game
    drawGame();
 }  else {
       let userWin = true;
       if(userChoice === "rock") {
           userWin = compChoice === "paper" ? false : true;
       }
       else if (userChoice === "paper") {
          userWin = compChoice === "scissors" ? false : true;
       }
       else {
          userWin = compChoice === "rock" ? false : true;
       }
       showWinner(userWin, userChoice, compChoice);

    }
};




choices.forEach((choice)=>{
  choice.addEventListener("click", ()=>{
   let userChoice = choice.getAttribute("id");
   
   playGame(userChoice);
  });
});