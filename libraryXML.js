const fs = require("fs");
const readline = require("readline");
const xml2js = require("xml2js");

// Read XML file
const data = fs.readFileSync("library.xml", "utf8");

xml2js.parseString(data, { explicitArray: false }, function(err, result) {
    if (err) {
        console.log("Error reading XML file");
        return;
    }

    const books = result.library.book;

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
});