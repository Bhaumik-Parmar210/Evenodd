// Four Different Variables
let num1 = 5;
let num2 = 10;
let num3 = 17;
let num4 = 20;

// Function
function checkEvenOdd(number, id){

    if(number % 2 === 0){
        document.getElementById(id).innerHTML =
        "The number " + number + " is Even";
        
        console.log("The number " + number + " is Even");
    }

    else{
        document.getElementById(id).innerHTML =
        "The number " + number + " is Odd";
        
        console.log("The number " + number + " is Odd");
    }
}

// Calling Function
checkEvenOdd(num1, "result1");
checkEvenOdd(num2, "result2");
checkEvenOdd(num3, "result3");
checkEvenOdd(num4, "result4");