function chngdice(){
var randno1 = Math.floor(Math.random() * 6) + 1;
var randomImage1 = "./images/dice" + randno1 + ".png";

document.querySelector(".img1").setAttribute("src", randomImage1);

var randno2 = Math.floor(Math.random() * 6) + 1;
var randomImage2 = "./images/dice" + randno2 + ".png";

document.querySelector(".img2").setAttribute("src", randomImage2);

if (randno1 > randno2) {
    document.querySelector("h1").innerHTML = " Player 1 Wins";
} else if (randno2 > randno1) {
    document.querySelector("h1").innerHTML = "Player 2 Wins";
} else {
    document.querySelector("h1").innerHTML = " Draw";
}
}