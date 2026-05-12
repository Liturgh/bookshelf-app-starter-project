// Do your work here...
let booksArray = [];

document.addEventListener('DOMContentLoaded', () => {
 
  if (localStorage.getItem('BOOKS')) {
    booksArray = JSON.parse(localStorage.getItem('BOOKS'));
  }

  
  renderBooks();

  document.getElementById('bookForm').addEventListener('submit', function (e) {
    e.preventDefault();
    addBook();
    document.dispatchEvent(new Event('bookChanged')); 
  });

  document.getElementById('searchBook').addEventListener('submit', function (e) {
    e.preventDefault();
    searchBooks();
  });

  
  document.addEventListener('bookChanged', () => {
    localStorage.setItem('BOOKS', JSON.stringify(booksArray)); 
    renderBooks();  
  });
});

function addBook() {
  const title = document.getElementById('bookFormTitle').value;
  const author = document.getElementById('bookFormAuthor').value;
  const year = document.getElementById('bookFormYear').value;
  const isComplete = document.getElementById('bookFormIsComplete').checked;

  const book = {
    id: new Date().getTime(),
    title,
    author,
    year: parseInt(year),
    isComplete
  };

  booksArray.push(book);
  document.dispatchEvent(new Event('bookChanged')); 
  document.getElementById('bookForm').reset();
}

function renderBooks() {
  const incompleteBookList = document.getElementById('incompleteBookList');
  const completeBookList = document.getElementById('completeBookList');
  incompleteBookList.innerHTML = '';
  completeBookList.innerHTML = '';

  booksArray.forEach((book) => {
    const bookElement = document.createElement('div');
    bookElement.setAttribute('data-bookid', book.id);
    bookElement.setAttribute('data-testid', 'bookItem');

    bookElement.innerHTML = `
      <h3 data-testid="bookItemTitle">${book.title}</h3>
      <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
      <p data-testid="bookItemYear">Tahun: ${book.year}</p>
      <div>
        <button data-testid="bookItemIsCompleteButton" onclick="toggleComplete(${book.id})">
          ${book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca'}
        </button>
        <button data-testid="bookItemDeleteButton" onclick="deleteBook(${book.id})">Hapus Buku</button>
        <button data-testid="bookItemEditButton" onclick="editBook(${book.id})">Edit Buku</button>
      </div>
    `;

    if (book.isComplete) {
      completeBookList.appendChild(bookElement);
    } else {
      incompleteBookList.appendChild(bookElement);
    }
  });
}

function toggleComplete(bookId) {
  const book = booksArray.find(book => book.id === bookId);
  if (book) {
    book.isComplete = !book.isComplete;
    document.dispatchEvent(new Event('bookChanged')); 
  }
}

function deleteBook(bookId) {
  booksArray = booksArray.filter(book => book.id !== bookId);
  document.dispatchEvent(new Event('bookChanged')); 
}

function editBook(bookId) {
  const book = booksArray.find(book => book.id === bookId);
  if (book) {
    document.getElementById('bookFormTitle').value = book.title;
    document.getElementById('bookFormAuthor').value = book.author;
    document.getElementById('bookFormYear').value = book.year;
    document.getElementById('bookFormIsComplete').checked = book.isComplete;

    deleteBook(bookId);

    document.getElementById('bookForm').scrollIntoView({ behavior: 'smooth' });
  }
}

function searchBooks() {
  const searchTitle = document.getElementById('searchBookTitle').value.toLowerCase();
  const filteredBooks = booksArray.filter(book => book.title.toLowerCase().includes(searchTitle));

  const incompleteBookList = document.getElementById('incompleteBookList');
  const completeBookList = document.getElementById('completeBookList');
  incompleteBookList.innerHTML = '';
  completeBookList.innerHTML = '';

  filteredBooks.forEach((book) => {
    const bookElement = document.createElement('div');
    bookElement.setAttribute('data-bookid', book.id);
    bookElement.setAttribute('data-testid', 'bookItem');

    bookElement.innerHTML = `
      <h3 data-testid="bookItemTitle">${book.title}</h3>
      <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
      <p data-testid="bookItemYear">Tahun: ${book.year}</p>
      <div>
        <button data-testid="bookItemIsCompleteButton" onclick="toggleComplete(${book.id})">
          ${book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca'}
        </button>
        <button data-testid="bookItemDeleteButton" onclick="deleteBook(${book.id})">Hapus Buku</button>
        <button data-testid="bookItemEditButton" onclick="editBook(${book.id})">Edit Buku</button>
      </div>
    `;

    if (book.isComplete) {
      completeBookList.appendChild(bookElement);
    } else {
      incompleteBookList.appendChild(bookElement);
    }
  });
}
