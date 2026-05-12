// script.js

function showMessage(){

  alert("Welcome To Shivay Fitness 💪");

}

function joinGym(){

  alert("Thanks For Joining Shivay Fitness 💪");

}

function calculateBMI(){

  let weight =
  document.getElementById("weight").value;

  let height =
  document.getElementById("height").value / 100;

  if(weight === "" || height === ""){

    document.getElementById("result").innerHTML =
    "Please enter all fields";

    return;
  }

  let bmi = weight / (height * height);

  let message = "";

  if(bmi < 18.5){

    message = "Underweight";

  }
  else if(bmi >= 18.5 && bmi < 25){

    message = "Normal Weight";

  }
  else if(bmi >= 25 && bmi < 30){

    message = "Overweight";

  }
  else{

    message = "Obese";

  }

  document.getElementById("result").innerHTML =
  "Your BMI is " + bmi.toFixed(2) + " (" + message + ")";

}

/* Counter Animation */

let count1 = 0;
let count2 = 0;
let count3 = 0;

let interval = setInterval(() => {

  if(count1 < 1000){
    count1 += 10;
    document.getElementById("members").innerHTML = count1 + "+";
  }

  if(count2 < 50){
    count2 += 1;
    document.getElementById("trainersCount").innerHTML = count2 + "+";
  }

  if(count3 < 25){
    count3 += 1;
    document.getElementById("awards").innerHTML = count3 + "+";
  }

}, 50);