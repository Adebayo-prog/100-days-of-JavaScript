const prompt = require("prompt-sync")();
let sum = 0;
let digit =0;
while (true){
   let number = Number(prompt("Enter Number of your choices: "));
    if (isNaN(number)){
        console.log("Invalid Input Try Again Later");
        continue;
    }
    else if (number < 0) {
    while (number < 0) {
    sum = 0;
    number = number * -1;
    
    while(number > 0){
	    digit = number % 10;
	    sum += digit;
	    number = Math.floor(number / 10);
	    }
        sum -= digit * 2;
	    number = sum;
	    if (sum > 0 || sum > -9)
	    break;
	    }
	    
    }
    while(number > 9){
        sum = 0;
    while(number > 0){
	    digit = number % 10;
	    sum += digit;
	    number = Math.floor(number / 10);
	    }
	    number = sum;
	    }
	    break;
	}
console.log(sum);
