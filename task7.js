const fbook1 = { title: "Pride and Prejudice  ", author:"Jane Austen", year: 1813 }
const fbook2 = { title: "Frankenstein", author: "Mary Shelley", year: 1818 }
const fbook3 = { title: "1984", author:"George Orwel ", year: 1949 }

const books = [fbook1, fbook2, fbook3];

console.log('Number of books:' + books.length);
console.log('Second book title: ' + books[1].title);

for (let i = 0; i < books.length; i++) {
    console.log(`${books[i].title} by ${books[i].author}`);
}