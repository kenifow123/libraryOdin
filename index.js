const myLibrary = [new Book('aaaa','aaaa'), new Book('bbb','bbb')];
const form = document.querySelector('form');

function Book(name, author) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
}

function addBookToLibrary(bookName, author) {
    let newBook = new Book(bookName, author);
    myLibrary.push(newBook);
}

function displayAllBooks(library) {
    let grid = document.querySelector('.grid-container');
    grid.innerHTML = '';

    for (let i = 0; i < library.length; i++) {
        let square = document.createElement('div');
        let name = document.createElement('h1');
        let author = document.createElement('h2');

        square.className = "square";
        name.textContent = library[i].name;
        author.textContent = library[i].author;
        square.appendChild(name);
        square.appendChild(author);
        grid.appendChild(square);

    }
}

//form submitted
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const bookName = document.querySelector('#book-name').value;
    const author = document.querySelector('#author').value;

    addBookToLibrary(bookName, author);
    displayAllBooks(myLibrary);
});

displayAllBooks(myLibrary);