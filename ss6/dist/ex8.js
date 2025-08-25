"use strict";
class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
    getId() { return this.id; }
    getTitle() { return this.title; }
    getAuthor() { return this.author; }
    getStock() { return this.stock; }
    getStatus() { return this.status; }
}
class Member {
    constructor(id, name, contact, lendedBooks = [], status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = lendedBooks;
        this.status = status;
    }
    getId() { return this.id; }
    getName() { return this.name; }
    getContact() { return this.contact; }
    getLendedBooks() { return this.lendedBooks; }
    getStatus() { return this.status; }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
    getMemberId() { return this.memberId; }
    getBookId() { return this.bookId; }
    getDueDate() { return this.dueDate; }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ID: ${book.getId()}, Tiêu đề: ${book.getTitle()}, Tác giả: ${book.getAuthor()}, Số lượng: ${book.getStock()}, Tình trạng: ${book.getStatus()}`);
        });
    }
}
const library = new Library();
const book1 = new Book("B001", "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 5, "Có sẵn");
const book2 = new Book("B002", "Số Đỏ", "Vũ Trọng Phụng", 3, "Có sẵn");
const book3 = new Book("B003", "Chí Phèo", "Nam Cao", 4, "Đã mượn");
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.showBooks();
