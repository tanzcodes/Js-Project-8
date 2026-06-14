function rollDice() {
    // 1. Math.random() se random number nikalna (0 se 1 ke beech)
    // 2. Us ko 6 se multiply karna aur +1 karna taake 1-6 tak aaye
    // 3. Math.floor() se point khatam karna
    var randomNumber = Math.floor(Math.random() * 6) + 1;

    // 4. Screen par number dikhana
    document.getElementById("diceResult").innerText = randomNumber;
}