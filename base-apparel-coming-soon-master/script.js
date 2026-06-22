const inputValue = document.getElementById("inputfield")
const button = document.getElementById("btn")
const outputValue = document.getElementById("output")
const outputPositive = document.getElementById("output-positive")

button.addEventListener("click", function btnClick(){
    event.preventDefault();
    let output = inputValue.value;
    if(String(output).length === 0){
        outputPositive.style.display="none";
        return outputValue.innerText="Please provide a valid email";
    } else if(!output.includes("@") || !output.includes(".com")){
        outputPositive.style.display="none";
         return outputValue.innerText="Please provide a valid email";
    }else{
        outputValue.style.display="none";
        return document.getElementById("output-positive").innerHTML="Successfully added to waitlist"

    }
}
)