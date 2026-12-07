const fs = require("fs");
const readline = require("readline");

// Read JSON file
const data = fs.readFileSync("library.json", "utf8");
const books = JSON.parse(data);

// Display all books
console.table(books);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Search for a book
function searchBook() {
    rl.question("Enter a book title (or exit): ", function(title) {
        if (title.toLowerCase() === "exit") {
            rl.close();
            return;
        }

        const book = books.find(
            b => b.title.toLowerCase() === title.toLowerCase()
        );

        if (book) {
            console.log("Title:", book.title);
            console.log("Author:", book.author);
            console.log("Year:", book.year);
        } else {
            console.log(title + " - Title not found");
        }

        searchBook();
    });
}

searchBook();