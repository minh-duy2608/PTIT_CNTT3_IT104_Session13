
function convertToNumber(value: number | string): number | null {
    const parsed = typeof value === "number" ? value : parseFloat(value);
    return isNaN(parsed) ? null : parsed;
}

function add(a: number | string, b: number | string): number | string {
    const numA = convertToNumber(a as string);
    const numB = convertToNumber(b as string);
    if (numA === null || numB === null) return "Tham số không hợp lệ";
    return numA + numB;
}

function subtract(a: number | string, b: number | string): number | string {
    const numA = convertToNumber(a as string);
    const numB = convertToNumber(b as string);
    if (numA === null || numB === null) return "Tham số không hợp lệ";
    return numA - numB;
}

function multiply(a: number | string, b: number | string): number | string {
    const numA = convertToNumber(a as string);
    const numB = convertToNumber(b as string);
    if (numA === null || numB === null) return "Tham số không hợp lệ";
    return numA * numB;
}

function divide(a: number | string, b: number | string): number | string {
    const numA = convertToNumber(a as string);
    const numB = convertToNumber(b as string);
    if (numA === null || numB === null) return "Tham số không hợp lệ";
    if (numB === 0) return "Không thể chia cho 0";
    return numA / numB;
}

function power(base: number | string, exponent: number | string): number | string {
    const numBase = convertToNumber(base as string);
    const numExponent = convertToNumber(exponent as string);
    if (numBase === null || numExponent === null) return "Tham số không hợp lệ";
    return Math.pow(numBase, numExponent);
}

function sqrt(base: number | string, root: number | string): number | string {
    const numBase = convertToNumber(base as string);
    const numRoot = convertToNumber(root as string);
    if (numBase === null || numRoot === null) return "Tham số không hợp lệ";
    if (numBase < 0) return "Căn bậc chẵn của số âm không hợp lệ";
    if (numRoot === 0) return "Căn bậc 0 không xác định";
    return Math.pow(numBase, 1 / numRoot);
}

function factorial(n: number | string): number | string {
    const num = convertToNumber(n as string);
    if (num === null) return "Tham số không hợp lệ";
    if (!Number.isInteger(num) || num < 0) return "Giai thừa chỉ áp dụng cho số nguyên không âm";
    let result = 1;
    for (let i = 2; i <= num; i++) {
        result *= i;
    }
    return result;
}

function calculate(operation: string): void {
    const input1 = (document.getElementById("input1") as HTMLInputElement).value;
    const input2 = (document.getElementById("input2") as HTMLInputElement).value;
    const resultElement = document.getElementById("result")!;
    let result: number | string;

    if (operation === "factorial") {
        result = factorial(input1);
    } else {
        if (!input1 || !input2) {
            result = "Vui lòng nhập cả hai số";
        } else {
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