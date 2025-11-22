// calculator program
const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}
function clearToDisplay(){
    display.value = "";
}
function del(){
    removevalue = display.value;
    display.value = removevalue.slice(0, -1)
}
function calculate(){
    try {
        display.value = eval(display.value);
    }
    catch(Error){
        display.value = "Error";
    }
}