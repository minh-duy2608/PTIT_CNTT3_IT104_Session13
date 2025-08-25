"use strict";
const listProduct = [
    {
        id: "P001",
        name: "Áo sơ mi",
        price: 300000,
        category: { id: "C001", name: "Thời trang nam" },
        discount: 60000
    },
    {
        id: "P002",
        name: "Quần jeans",
        price: 450000,
        category: { id: "C001", name: "Thời trang nam" }
    },
    {
        id: "P003",
        name: "Váy maxi",
        price: 500000,
        category: { id: "C002", name: "Thời trang nữ" },
        discount: 100000
    }
];
function getFinalPrice(product) {
    return product.discount ? product.price - product.discount : product.price;
}
function printProductInfo(product) {
    const finalPrice = getFinalPrice(product);
    console.log(`Tên: ${product.name}`);
    console.log(`Giá gốc: ${product.price} VND`);
    console.log(`Giá sau giảm: ${finalPrice} VND`);
    console.log(`Danh mục: ${product.category.name}`);
}
printProductInfo(listProduct[0]);
