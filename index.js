const myLibrary = [];
const form = document.querySelector('form');

function Book(name, author) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
}

function addBookToLibrary() {
    let newBook = new Book();
}

function displayAllBooks(library) {
    for (let i = 0; i < library.length; i++) {

    }
}

//form submitted
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const bookName = document.querySelector('book-name');
});