/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded? 
// When do they need to be reset or updated?

//cost vars
let dailyCost = 35;
let numDays = 0;

//html elements
let monday = document.getElementById("monday");
let tuesday = document.getElementById("tuesday");
let wednesday = document.getElementById("wednesday");
let thursday = document.getElementById("thursday");
let friday = document.getElementById("friday");

let clearButton = document.getElementById("clear-button");
let halfButton = document.getElementById("half");
let fullButton = document.getElementById("full");

//(is there an easier way to add so many event listeners that call the same function?)
monday.addEventListener("click", updateDays);
tuesday.addEventListener("click", updateDays);
wednesday.addEventListener("click", updateDays);
thursday.addEventListener("click", updateDays);
friday.addEventListener("click", updateDays);

clearButton.addEventListener("click", clearDays);
halfButton.addEventListener("click", changeToHalfDays);
fullButton.addEventListener("click", changeToFullDays);


/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!

function updateDays(){
    if(!this.classList.contains("clicked")){
        numDays++;
    }else{
        numDays--;
    }

    this.classList.toggle("clicked");
    recalculate();
}

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.
function clearDays(){
    let dayButtons = document.getElementsByTagName("li");

    for(i = 0; i < dayButtons.length; i++){
        dayButtons[i].classList.remove("clicked");
    }

    numDays = 0;
    costPerDay = 0;
    recalculate();
}

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.
function changeToHalfDays(){
    dailyCost = 20;

    halfButton.classList.add("clicked");
    fullButton.classList.remove("clicked");
    recalculate();
}
// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.
function changeToFullDays(){
    dailyCost = 35;

    fullButton.classList.add("clicked");
    halfButton.classList.remove("clicked");
    recalculate();
}

/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value
function recalculate(){
    let costLabel = document.getElementById("calculated-cost")

    let totalCost = numDays * dailyCost;
    costLabel.innerHTML = totalCost;
}

