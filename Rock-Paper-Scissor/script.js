let rockBtn = document.getElementById("rock-btn")
let paperBtn = document.getElementById("paper-btn")
let scissorBtn = document.getElementById("scissor-btn")
let chooseTxt = document.getElementById("choose-txt")
let botTxt = document.getElementById("bot-txt")
let arrElm = ["rock", "paper", "scissor"]
let tieResult = document.getElementById("tie-result")
let botCal;
let botScore = 0;
let myScore = 0;

// botTxt.innerHTML = `Bot chooses ${botCal}`
botTxt.innerHTML = " "


let yourScoreElem = document.getElementById("your-score")
let botScoreElem = document.getElementById("bot-score")







function botClick() {
  botCal = arrElm[Math.floor(Math.random() * 3)]
  botTxt.innerHTML = `Bot chooses ${botCal}`
}


rockBtn.addEventListener("click", function () {
  chooseTxt.innerHTML = "you choose <strong>rock</strong>"
  tieResult.textContent = ""

  botClick()


  if (botCal === "rock") {
    tieResult.textContent = "It's a tie"
  } else if (botCal === "paper") {
    botScore += 1
    tieResult.textContent = "Bot wins"
    botScoreElem.textContent = botScore
  } else if (botCal === "scissor") {
    myScore += 1
    tieResult.textContent = "You win"
    yourScoreElem.textContent = myScore
  }

})

paperBtn.addEventListener("click", function () {
  chooseTxt.innerHTML = "you choose <strong>paper</strong>"
  tieResult.textContent = ""



  botClick()
  if (botCal === "paper") {
    tieResult.textContent = "It's a tie"
  } else if (botCal === "rock") {
    myScore += 1
    tieResult.textContent = "you win"
    yourScoreElem.textContent = myScore
  } else if (botCal === "scissor") {
    botScore += 1
    tieResult.textContent = "Bot wins"
    botScoreElem.textContent = botScore

  }


})

scissorBtn.addEventListener("click", function () {
  chooseTxt.innerHTML = "you choose <strong>scissor</strong>"
  tieResult.textContent = ""

  botClick()
  if (botCal === "scissor") {
    tieResult.textContent = "It's a tie"
  } else if (botCal === "paper") {
    myScore += 1
    tieResult.textContent = "You win"
    yourScoreElem.textContent = myScore

  } else if (botCal === "rock") {
    botScore += 1
    tieResult.textContent = "Bot wins"
    botScoreElem.textContent = botScore

  }

})
