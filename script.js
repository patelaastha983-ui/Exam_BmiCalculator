function calculateBMI(){

let age=document.getElementById("age").value;
let gender=document.getElementById("gender").value;
let height=document.getElementById("height").value;
let weight=document.getElementById("weight").value;

if(age=="" || height=="" || weight==""){
alert("Please fill all fields");
return;
}

let h=height/100;
let bmi=weight/(h*h);
let category="";

if(bmi<18.5)
category="Mild Thinness";

else if(bmi<25)
category="Normal";

else if(bmi<30)
category="Overweight";

else
category="Obese Class III";

document.getElementById("result").innerHTML="BMI = "+bmi.toFixed(2);

document.getElementById("status").innerHTML=category;

}
