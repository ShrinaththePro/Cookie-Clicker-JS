const cookie = document.getElementById("cookie");
const count = document.getElementById("count");

let counter = 0 ;
let count_multiplier = 1;

cookie.addEventListener("click", clickcookie);

function clickcookie() {
    counter += count_multiplier;
    console.log(counter);
    count.textContent = counter;
}



function buyBetterClicks(){
    if (counter >= betterClick.startingPrice){
        betterClick.startingPrice = Math.ceil(betterClick.startingPrice);
        count_multiplier  += 1;
        counter -= betterClick.startingPrice;
        count.textContent = counter;
        betterClick.startingPrice *= 1.15;
    }
}

class upgrade{
    constructor(effect, startingPrice, element){
        this.startingPrice = startingPrice;
        element.addEventListener("click", effect)
    }
}

const betterClick = new upgrade(buyBetterClicks, 15, document.getElementById("betterClicks"));

//Maybe what I can do is feed the startingPrice into the function?
//Prob have to make it so it creates a new button in the upgrade system too.