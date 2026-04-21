let myLibrary = [new Book('aaaa','aaaa', 111), new Book('bbb','bbb', 222)];
const form = document.querySelector('form');

function Book(name, author, pages) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.read = false;


}

Book.prototype.toggleRead = function(){
    this.read = !this.read;
}

function addBookToLibrary(bookName, author, pages) {
    let newBook = new Book(bookName, author, pages);
    myLibrary.push(newBook);
    return newBook;
}

function displayAllBooks(library) {
    let grid = document.querySelector('.grid-container');
    grid.innerHTML = '';

    for (let i = 0; i < library.length; i++) {
        let square = document.createElement('div');
        let name = document.createElement('h1');
        let author = document.createElement('h2');
        let pages = document.createElement('h3');
        let deleteButton = document.createElement('button');
        let read = document.createElement('button');

        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-button';
        read.className = 'read-button';
        read.textContent = 'Read';

        square.className = "square";
        name.className = "name";
        name.textContent = library[i].name;
        author.textContent = library[i].author;
        pages.textContent = library[i].pages;
        square.appendChild(name);
        square.appendChild(author);
        square.appendChild(pages);
        square.appendChild(deleteButton);
        square.appendChild(read);

        let book = library[i];

        // square.querySelector(".read-button").addEventListener("click", () => {
        //     book.toggleRead();
        //     displayAllBooks(myLibrary);
        // });

        square.querySelector('.read-button').addEventListener('click', () => {
            book.toggleRead();
            displayAllBooks(myLibrary);
        });

        square.querySelector('.delete-button').addEventListener('click', () => {
            myLibrary = myLibrary.filter((b) => b.name !== book.name);
            console.log('delete');
            displayAllBooks(myLibrary);})

        if (library[i].read === true) {
            square.style.backgroundColor = 'lightgreen';
        }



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

const deleteButtons = document.querySelectorAll('.delete-button');

document.addEventListener('click', (event) => {
    let parent = event.target.parentElement;
    if (event.target.matches('.delete-button')) {
        parent.remove();
    }

    // for (let i = 0; i < myLibrary.length; i++) {
    //     if (myLibrary[i].read === true) {
    //         console.log(myLibrary[i]);
    //     }
    // }


});

