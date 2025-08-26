let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
console.log(choices);
let msg = document.querySelector("#message");
const usersscore = document.querySelector("#user-sc");
const compsscore = document.querySelector("#comp-sc");

const Draw = () => {
    msg.innerText = "  It was a Draw. Play Again  ";
    msg.style.backgroundColor = " #031f3b ";
}

const winner = (userwin,computerGenChoice,userChoice) => {
         if(userwin){
            userScore++;
            usersscore.innerText = userScore;
            msg.innerText = ` You Win! your ${userChoice} beats ${computerGenChoice} `;
            msg.style.backgroundColor = "green";
         } else{
           computerScore++;
           compsscore.innerText = computerScore;
            msg.innerText =  ` You Lost. ${computerGenChoice} beats your ${userChoice} `;
              msg.style.backgroundColor = "red";
         }
}

const computerChoice = () => {
    const options = ["rock","paper","scissors"];
    let randomChoice = Math.floor(Math.random() * 3);
    return  options[randomChoice];
}

const playGame = (userChoice) => {
    computerGenChoice = computerChoice();
    console.log("user choosed : ",userChoice)
    console.log("comp choosed : ",computerGenChoice)
    
            if (userChoice === computerGenChoice){
                Draw();
            } else {
                let userwin = true;

                if(userChoice === "rock"){
                      //scissors,paper
                      userwin = computerGenChoice === "paper" ? false : true ; 
                } else if (userChoice === "paper"){
                    userwin = computerGenChoice === "scissors" ? false : true ; 
                } else {
                    userwin = computerGenChoice === "rock" ? false : true ;
                }
                winner(userwin,computerGenChoice,userChoice);
            }
}


choices.forEach((choice) => {
    choice.addEventListener("click" , () => {
         let userChoice = choice.getAttribute("id");
         playGame(userChoice);
    });
});

