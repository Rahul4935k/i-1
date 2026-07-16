function calculatePercentage() {

    let total = Number(document.getElementById("total").value);

    let obtained =
        Number(document.getElementById("obtained1").value) +
        Number(document.getElementById("obtained2").value) +
        Number(document.getElementById("obtained3").value) +
        Number(document.getElementById("obtained4").value);

    if (total <= 0) {
        alert("Please enter valid total marks.");
        return;
    }

    if (obtained > total) {
        alert("Obtained marks cannot be greater than total marks.");
        return;
    }

    let percentage = (obtained / total) * 100;

    document.getElementById("result").innerHTML =
        "Percentage = " + percentage.toFixed(2) + "%";
}