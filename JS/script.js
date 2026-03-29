let numberOne = document.getElementById("firstNumber");
let numberTwo = document.getElementById("secondNumber");

let userValue = document.getElementById("userInput");
let successMsg = "Congradulation! You got it right!";
let failureMsg = "Please Try Again!";



function restartButton() {
    let randomOne = Math.random() * 100;
    let intOne = Math.ceil(randomOne);
    numberOne.textContent = intOne;
    let randomTwo = Math.random() * 100;
    let intTwo = Math.ceil(randomTwo);
    numberTwo.textContent = intTwo;
    let gameResult = document.getElementById("gameResult");
    gameResult.textContent = "";
    userValue.value = "";

}
restartButton();

function checkButton() {

    let additionValue = parseInt(numberOne.textContent) + parseInt(numberTwo.textContent);

    if (parseInt(userValue.value) === additionValue) {
        let gameResult = document.getElementById("gameResult");
        gameResult.textContent = successMsg;

        gameResult.style.backgroundColor = "#028a0f";

    } else {
        let gameResult = document.getElementById("gameResult");
        gameResult.textContent = failureMsg;
        gameResult.style.backgroundColor = "#1e217c";
    }
}