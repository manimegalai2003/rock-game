
    let playerScore = 0;
    let computerScore = 0;
    let ties = 0;

    function play(playerChoice) {
      const choices = ["rock", "paper", "scissors"];
      const computerChoice = choices[Math.floor(Math.random() * 3)];

      let result = "";

      if (playerChoice === computerChoice) {
        result = "It's a Tie!";
        ties++;
      } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
      ) {
        result = "You Win!";
        playerScore++;
      } else {
        result = "Computer Wins!";
        computerScore++;
      }

      document.getElementById("result").innerHTML =
        `You chose <b>${playerChoice}</b>, computer chose <b>${computerChoice}</b>. <br>${result}`;
      document.getElementById("score").innerHTML =
        `Player: ${playerScore} | Computer: ${computerScore} | Ties: ${ties}`;
    }