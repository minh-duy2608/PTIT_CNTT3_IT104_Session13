"use strict";
let input = "banana";
function removeDuplicateChars(str) {
    return [...new Set(str)].join("");
}
console.log(`Input: ${input}`);
console.log(`Output: ${removeDuplicateChars(input)}`);
input = "hello world";
console.log(`Input: ${input}`);
console.log(`Output: ${removeDuplicateChars(input)}`);
