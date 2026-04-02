const myLibrary = [new Book('aaaa','aaaa', 111), new Book('bbb','bbb', 222)];
const form = document.querySelector('form');

function Book(name, author, pages) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.pages = pages;
}

function addBookToLibrary(bookName, author, pages) {
    let newBook = new Book(bookName, author, pages);
    myLibrary.push(newBook);
}

function displayAllBooks(library) {
    let grid = document.querySelector('.grid-container');
    grid.innerHTML = '';

    for (let i = 0; i < library.length; i++) {
        let square = document.createElement('div');
        let name = document.createElement('h1');
        let author = document.createElement('h2');
        let pages = document.createElement('h3');

        square.className = "square";
        name.textContent = library[i].name;
        author.textContent = library[i].author;
        pages.textContent = library[i].pages;
        square.appendChild(name);
        square.appendChild(author);
        square.appendChild(pages);
        grid.appendChild(square);

    }
}

//form submitted
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const bookName = document.querySelector('#book-name').value;
    const author = document.querySelector('#author').value;
    const pages = document.querySelector('#pages').value;

    addBookToLibrary(bookName, author, pages);
    displayAllBooks(myLibrary);
});

displayAllBooks(myLibrary);