const display=document.getElementById("display");
function appendValue(value){
if(display.value==="Error"){
    display.value="";
}
display.value+=value;
glowEffect();
}
function clearDisplay(){
    display.value="";
    glowEffect();
}
function dlt(){
display.value=display.value.slice(0,-1);
glowEffect();
}
function calculate(){
    try{
        let expression=display.value.replace(/%/g,"/100");
        let result = eval(expression);
         if (result === Infinity || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    }
    catch{
        display.value="Error";
    }
    glowEffect();
}
document.addEventListener('keydown', function (e){
  let key=e.key;
  if(key>="0" || key <="9"||
     key==="+" ||
     key==="-" ||
     key==="*" ||
     key==="/" ||
     key==="." ||
     key==="%"
    
  ){
    appendValue(key);
  }
    else if(key==="Enter"){
    e.preventDefault();
    calculate();
 }
 else if(key==="Backspace"){
    dlt();
 }
 else if(key==="Delete"){
    clearDisplay();
 }
})
function glowEffect(){
    display.style.boxShadow="0 0 20px rgba(142, 110, 83,.3)";
     setTimeout(() => {
        display.style.boxShadow =
            "inset 0 0 15px rgba(198, 156, 114,.3)";
    }, 200);
}
const buttons=document.querySelectorAll('button');
buttons.forEach((button)=>{
button.addEventListener('mouseenter',()=>{
button.style.transform=("translateY(-5px) scale(1.05)");
})
button.addEventListener('mouseleave',()=>{
button.style.transform=("translateY(0px) scale(1.00)");
})
})