class Book {
  constructor(
    private id: string,
    private title: string,
    private author: string,
    private stock: number,
    private status: string
  ) {}
  
  getId(): string { return this.id; }
  getTitle(): string { return this.title; }
  getAuthor(): string { return this.author; }
  getStock(): number { return this.stock; }
  getStatus(): string { return this.status; }
}

class Member {
  constructor(
    private id: string,
    private name: string,
    private contact: string,
    private lendedBooks: LendedBook[] = [],
    private status: string
  ) {}
  
  getId(): string { return this.id; }
  getName(): string { return this.name; }
  getContact(): string { return this.contact; }
  getLendedBooks(): LendedBook[] { return this.lendedBooks; }
  getStatus(): string { return this.status; }
}

class LendedBook {
  constructor(
    private memberId: string,
    private bookId: string,
    private dueDate: Date
  ) {}
  
  getMemberId(): string { return this.memberId; }
  getBookId(): string { return this.bookId; }
  getDueDate(): Date { return this.dueDate; }
}

class Library {
  private books: Book[] = [];
  private members: Member[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  showBooks(): void {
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