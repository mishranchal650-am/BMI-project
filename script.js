var heightInput = document.querySelector('#height');
var weightInput = document.querySelector('#weight');

var result = document.querySelector('#result');
var category= document.querySelector('#category');

var calculateBtn = document.querySelector('#calculate');
var resetBtn = document.querySelector('#reset');

calculateBtn.addEventListener("click",function(){

    var height = heightInput.value;
    var weight = weightInput.value;

    if(height ==="" || weight ===""){
        alert("Please enter height and weight");
        return;
    }

    var heightMeter = height / 100;
    var bmi = weight/(heightMeter*heightMeter);
    bmi = bmi.toFixed(2);

    result.innerText = "Your BMI: " + bmi;

    if(bmi<18.5){
        category.innerText = "Underweight";
        category.className = "underweight";
    }
    else if (bmi>=18.5 && bmi<=24.9){
        category.innerText = "Normal Weight";
        category.className = "normalweight";
    }
    else if (bmi>=25 && bmi<=29.9){
        category.innerText = " OverWeight";
        category.className = "overweight";
    }
    else{
        category.innerText = "Obese";
        category.className = "obese";
    }
});

resetBtn.addEventListener("click",function(){
    heightInput.value = "";
    weightInput.value = "";

    result.innerText="Your BMI:";
    category.innerText="";

})