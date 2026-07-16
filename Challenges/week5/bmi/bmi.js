function calculateBMI(){

    let height = Number(document.getElementById("height").value);
    let weight = Number(document.getElementById("weight").value);

    if(height === 0 || weight === 0){

        alert("Please enter both height and weight.");

        return;
    }

    let heightMeter = height / 100;

    let bmi = weight / (heightMeter * heightMeter);

    document.getElementById("bmiResult").innerHTML =
    "Your BMI is : " + bmi.toFixed(2);

    let status = "";

    if(bmi < 18.5){

        status = "🔵 Underweight";

        document.getElementById("status").style.color = "blue";

    }
    else if(bmi >= 18.5 && bmi < 25){

        status = "🟢 Normal Weight";

        document.getElementById("status").style.color = "green";

    }
    else if(bmi >= 25 && bmi < 30){

        status = "🟠 Overweight";

        document.getElementById("status").style.color = "orange";

    }
    else{

        status = "🔴 Obese";

        document.getElementById("status").style.color = "red";

    }

    document.getElementById("status").innerHTML = status;

}