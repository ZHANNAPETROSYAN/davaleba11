function rockPaperScissors() {
    let player1 = prompt("Player 1, enter rock, paper, or scissors:").toLowerCase();
    let player2 = prompt("Player 2, enter rock, paper, or scissors:").toLowerCase();

    if (player1 === player2) {
        console.log("ფრეა!");
    } else {
        if (player1 === "rock") {
            if (player2 === "scissors") {
                console.log("მოიგო პირველმა");
            } else {
                console.log("მოიგო მეორემ");
            }
        } 
        else if (player1 === "scissors") {
            if (player2 === "paper") {
                console.log("მოიგო პირველმა");
            } else {
                console.log("მოიგო მეორემ");
            }
        } 
        else if (player1 === "paper") {
            if (player2 === "rock") {
                console.log("მოიგო პირველმა");
            } else {
                console.log("მოიგო მეორემ");
            }
        }
    }
}

rockPaperScissors();