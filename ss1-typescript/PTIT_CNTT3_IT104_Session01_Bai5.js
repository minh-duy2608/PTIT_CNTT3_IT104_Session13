function checkParity(num) {
    if (typeof num !== 'number' || !Number.isInteger(num)) {
        return `${num} not is number`;
    }
    
    if (num % 2 === 0) {
        return `${num} is an even number`;
    } else {
        return `${num} is odd`;
    }
}

console.log(checkParity('a')); 
console.log(checkParity(10));  
console.log(checkParity(7));   