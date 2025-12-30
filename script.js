let game = document.getElementById("game");
let attemptsText = document.getElementById("attempts");


let values = ["A", "A", "B", "B", "C", "C", "D", "D"];
let first = null;
let second = null;

let attempts = 0;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startGame() {
    game.innerHTML = "";
    attempts = 0;
    attemptsText.textContent = attempts;

    let shuffled = shuffle(values);

    shuffled.forEach(value => {
        let card = document.createElement("div");
        card.className = "card";
        card.dataset.value = value;
        card.textContent = "";

        card.addEventListener("click", () => flipCard(card));

        game.appendChild(card);
    });
}


function flipCard(card){
    if(card.classList.contains("open") || card.classList.contains("matched")){
        return;
    }

    card.classList.add("open");
    card.textContent = card.dataset.value;

    if(!first){
        first = card;
        return;
    }

    second = card;
    attempts = attempts + 1;
    attemptsText.textContent = attempts;

    if(first.dataset.value === second.dataset.value){
        first.classList.add("matched");
        second.classList.add("matched");
        first = null;
        second = null;
        return;
    }else{
        setTimeout(() => {
            first.classList.remove("open");
            second.classList.remove("open");
            first.textContent = "";
            second.textContent = "";
            first = null;
            second = null;
            
        }, 1000);
    }
}

document.getElementById("resetBtn").addEventListener("click", startGame);

startGame();