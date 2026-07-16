function checkLeapYear(){

    let year = Number(document.getElementById("year").value);

    if(document.getElementById("year").value === ""){

        alert("Please enter a year.");

        return;

    }

    if((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)){

        document.getElementById("result").innerHTML =
        "✅ " + year + " is a Leap Year.";

        document.getElementById("result").style.color = "green";

    }
    else{

        document.getElementById("result").innerHTML =
        "❌ " + year + " is NOT a Leap Year.";

        document.getElementById("result").style.color = "red";

    }

}