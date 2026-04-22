let number = 1634;
let count = 0;
let temp;
let sum = 0;
let n = number;
console.log("Number:",number);

while (n>=1) {
    temp = n % 10;
    sum += temp;
    n = Math.floor(n/10);
    
}
console.log("Sum of its digits:",sum);

let c = number;

while (c>=1) {

    c=c/10;
    count++;
}

let d = number;
let temp1;
let armstrong = 0;

while (d>=1) {
    temp1 = d%10;
    armstrong += temp1**count;
    d = Math.floor(d/10);
}

if (armstrong === number) {
    console.log("Is it an Armstrong number ? Yes ");
    
}
else{
    console.log("Is it an Armstrong number ? No ");
}

let IsPrime = true;

if (number <= 1) {
    IsPrime = false;
}
else{
    for (let index = 2; index < number-1; index++) {
        if (number % index === 0) {
            IsPrime = false;
            break;
        }  
    }
}

if (IsPrime) {
    console.log("Is it a Prime number ? Yes");
    
}
else{
    console.log("Is it a Prime number ? No");
}


console.log("factors :");
for (let i = 1; i < number; i++){
    
    if (number%i === 0) {
        console.log(i);
        
    }  
}









