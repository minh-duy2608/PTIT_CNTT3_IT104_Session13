let input: string = "banana";

function removeDuplicateChars(str: string): string {
    return [...new Set(str)].join("");
}

console.log(`Input: ${input}`);
console.log(`Output: ${removeDuplicateChars(input)}`);

input = "hello world";
console.log(`Input: ${input}`);
console.log(`Output: ${removeDuplicateChars(input)}`);
