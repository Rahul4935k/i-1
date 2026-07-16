var gamePattern = [];
var buttonColours = ["red", "blue", "green", "yellow"];

$(document).keydown(function () {
    nextSequence();
});

function nextSequence() {

    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColours[randomNumber];

    gamePattern.push(randomChosenColour);

    animateFlash(randomChosenColour);

    // Play sound
    playSound(randomChosenColour);
}

function animateFlash(currentColour) {

    $("#" + currentColour).addClass("flash-effect");

    setTimeout(function () {
        $("#" + currentColour).removeClass("flash-effect");
    }, 150);
}

function playSound(name) {
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}