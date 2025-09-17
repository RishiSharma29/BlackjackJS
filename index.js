let firstCard = 0
let secondCard = 0
let sum = 0
let hasBlackJack = false
let isAlive = false
let gameStarted = false
let message = ""
let cards = []

function calculate() {
    // Reset and start new game
    firstCard = Math.floor(Math.random() * 10) + 2
    secondCard = Math.floor(Math.random() * 10) + 2
    sum = firstCard + secondCard
    cards = [firstCard, secondCard]
    gameStarted = true
    isAlive = true
    hasBlackJack = false
    
    // Check game status
    checkGameStatus()
}

function checkGameStatus() {
    if (sum < 21) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "You've got Blackjack!"
        hasBlackJack = true
        isAlive = false  // Game ends when you get blackjack
    } else {
        message = "You're out of the game!"
        isAlive = false
    }
    
    document.getElementById("message-el").textContent = message
    document.getElementById("cards-el").textContent = "Cards: " + cards.join(" ")
    document.getElementById("sum-el").textContent = "Sum: " + sum
}

function newCard() {
    if (!gameStarted) {
        document.getElementById("message-el").textContent = "Please start the game first!"
        return
    }
    
    if (isAlive === true && hasBlackJack === false) {
        let newCardValue = Math.floor(Math.random() * 10) + 2
        sum += newCardValue
        cards.push(newCardValue)
        checkGameStatus()  // Use checkGameStatus instead of calculate
    } else {
        document.getElementById("message-el").textContent = "Cannot draw new card. Game is over!"
    }
}