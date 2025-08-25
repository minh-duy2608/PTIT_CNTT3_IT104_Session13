"use strict";
function convertToNumber(value) {
    const parsed = typeof value === "number" ? value : parseFloat(value);
    return isNaN(parsed) ? null : parsed;
}
function add(a, b) {
    const numA = convertToNumber(a);
    const numB = convertToNumber(b);
    if (numA === null || numB === null)
        return "Tham số không hợp lệ";
    return numA + numB;
}
function subtract(a, b) {
    const numA = convertToNumber(a);
    const numB = convertToNumber(b);
    if (numA === null || numB === null)
        return "Tham số không hợp lệ";
    return numA - numB;
}
function multiply(a, b) {
    const numA = convertToNumber(a);
    const numB = convertToNumber(b);
    if (numA === null || numB === null)
        return "Tham số không hợp lệ";
    return numA * numB;
}
function divide(a, b) {
    const numA = convertToNumber(a);
    const numB = convertToNumber(b);
    if (numA === null || numB === null)
        return "Tham số không hợp lệ";
    if (numB === 0)
        return "Không thể chia cho 0";
    return numA / numB;
}
function power(base, exponent) {
    const numBase = convertToNumber(base);
    const numExponent = convertToNumber(exponent);
    if (numBase === null || numExponent === null)
        return "Tham số không hợp lệ";
    return Math.pow(numBase, numExponent);
}
function sqrt(base, root) {
    const numBase = convertToNumber(base);
    const numRoot = convertToNumber(root);
    if (numBase === null || numRoot === null)
        return "Tham số không hợp lệ";
    if (numBase < 0)
        return "Căn bậc chẵn của số âm không hợp lệ";
    if (numRoot === 0)
        return "Căn bậc 0 không xác định";
    return Math.pow(numBase, 1 / numRoot);
}
function factorial(n) {
    const num = convertToNumber(n);
    if (num === null)
        return "Tham số không hợp lệ";
    if (!Number.isInteger(num) || num < 0)
        return "Giai thừa chỉ áp dụng cho số nguyên không âm";
    let result = 1;
    for (let i = 2; i <= num; i++) {
        result *= i;
    }
    return result;
}
function calculate(operation) {
    const input1 = document.getElementById("input1").value;
    const input2 = document.getElementById("input2").value;
    const resultElement = document.getElementById("result");
    let result;
    if (operation === "factorial") {
        result = factorial(input1);
    }
    else {
        if (!input1 || !input2) {
            result = "Vui lòng nhập cả hai số";
        }
        else {
            switch (operation) {
                case "add":
                    result = add(input1, input2);
                    break;
                case "subtract":
                    result = subtract(input1, input2);
                    break;
                case "multiply":
                    result = multiply(input1, input2);
                    break;
                case "divide":
                    result = divide(input1, input2);
                    break;
                case "power":
                    result = power(input1, input2);
                    break;
                case "sqrt":
                    result = sqrt(input1, input2);
                    break;
                default:
                    result = "Phép tính không hợp lệ";
            }
        }
    }
    resultElement.textContent = `Kết quả: ${result}`;
}
