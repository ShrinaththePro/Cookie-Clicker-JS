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

//const betterClicks = 
const autoClicks = document.getElementById("autoClicks");

let betterClicksCost = 15;
let autoClicksCost = 15;

//betterClicks.addEventListener("click", buyBetterClicks);

function buyBetterClicks(){
    if (counter >= betterClicksCost){
        count_multiplier  += 1;
        counter -= betterClicksCost;
        count.textContent = counter;
        betterClicksCost *= 1.15;
    }
}

/*
create game object, make game mechanics and stuff constructors. including png and styling. + Ascension to new style which will be harder.
*/


class upgrade{
    constructor(effect, startingPrice, element){
        this.effect = effect;
        this.startingPrice = startingPrice;
        this.element = element
        element.addEventListener("click", effect)
    }
}

const betterClick = new upgrade(buyBetterClicks, 15, document.getElementById("betterClicks"));