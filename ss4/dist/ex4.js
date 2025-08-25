"use strict";
function handleUnionType(input) {
    if (typeof input === "string") {
        console.log(`${input.length} ký tự`);
    }
    else {
        console.log(input % 2 === 0 ? "Đây là số chẵn" : "Đây là số lẻ");
    }
}
handleUnionType("abc123");
handleUnionType(10);
