const display = document.getElementById('display');


// Add character to display 
function appendChar(char){
    display.value += char;
}

// Clear's the display
function clearDisplay(){
    display.value = '';
}

function deleteChar(){
    display.value = display.value.slice(0,-1);
}
async function calculate(){
    try{
        display.value = eval(display.value);
        console.log(display.value);
    }catch{
        display.value ="Error"
    }
}

// Keyboard Support
document.addEventListener("keydown",(e) =>{
  const key = e.key;

  //If the key is Number or operator.Add to display
  if (/[0-9\-*+%/.]/.test(key)) {
    appendChar(key);
  }
  // Enter or = → calculate
  else if (key === "Enter" || key === "=") {
    e.preventDefault();
    console.log(key);
    calculate();
  }
  // Backspace → delete last character
  else if (key === "Backspace") {
    deleteChar();
  }
  // Escape → clear display
  else if (key === "Escape") {
    clearDisplay();
  }
})





