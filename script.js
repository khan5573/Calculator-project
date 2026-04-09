let display = document.getElementById("display");
let history = document.getElementById("history");

function append(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

function calculate(){

try{

let result = eval(display.value);

let li = document.createElement("li");
li.textContent = display.value + " = " + result;
history.appendChild(li);

display.value = result;

}

catch{
display.value="Error";
}

}

// Keyboard Support

document.addEventListener("keydown", function(e){

if("0123456789+-*/.%".includes(e.key)){
display.value += e.key;
}

if(e.key === "Enter"){
calculate();
}

if(e.key === "Backspace"){
deleteLast();
}

});