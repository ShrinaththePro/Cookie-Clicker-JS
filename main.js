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