function findLargest(){

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    if(document.getElementById("num1").value === "" ||
       document.getElementById("num2").value === ""){

        alert("Please enter both numbers.");
        return;
    }

    if(num1 > num2){
        document.getElementById("result").innerHTML =
        "✅ Largest Number is " + num1;
    }
    else if(num2 > num1){
        document.getElementById("result").innerHTML =
        "✅ Largest Number is " + num2;
    }
    else{
        document.getElementById("result").innerHTML =
        "🤝 Both numbers are equal.";
    }

}