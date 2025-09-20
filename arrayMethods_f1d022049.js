const books = ["Python for Beginner","Experiment King of Tomorrow", "Serat Wedhatama", 
    "Belajar Mudah Bahasa Inggris", "Soul Reflection", "The Black Swan", "Factfulness", 
    "Thingkinf, Fast and Slow", "Getting to Yes", "The Visual MBA"
]
console.log("List Buku Saya!")
console.log(books)

console.log("=== Implementasi map() ===")
console.log("1. Menjadikan UpperCase dan Menambahkan Status")
const upperCase_Status_Books = books.map(book => ({
    title:book.toUpperCase(),
    status: "Completed".toUpperCase()
}))
console.log(upperCase_Status_Books)


console.log("\n=== Implementasi filter() ===")
console.log("2. Memfilter buku yang menjadi rekomendasi berdasarkan nilai index");
const recommendedBooks = books.filter((book, index) => index>=5)
console.log(recommendedBooks)

console.log("\n=== Implementasi reduce() ===")
console.log("3. Total Jumlah Kata di Semua Judul");
const totalWords = books.reduce((acc, book) => acc + book.split(" ").length, 0);
console.log(`Total jumlah kata: ${totalWords}`);

console.log("\n=== Implementasi find() ===")
console.log("4. Mencari Buku Pertama yang Dimulai dengan 'The'");
const theBook = books.find((book, index, array) => {
  const startsWithThe = book.startsWith("The");
  console.log(`Memeriksa buku "${book}" (indeks ${index}): Dimulai dengan "The"? ${startsWithThe}`);
  return startsWithThe;
});
console.log(`Buku pertama yang dimulai dengan "The": ${theBook || "Tidak ditemukan"}`);

console.log("\n=== Implementasi some() ===")
console.log("5. Apakah Ada Buku dengan Judul < 15 Karakter?");
const hasShortTitle = books.some((book, index, array) => {
  const length = book.length;
  console.log(`Memeriksa buku "${book}" (indeks ${index}): ${length} karakter`);
  return length < 15;
});
console.log(`Ada buku dengan judul < 10 karakter: ${hasShortTitle}`);


console.log("\n=== Implementasi every() ===")
console.log("6. Apakah Semua Buku Memiliki Setidaknya 3 Kata?");
const allHaveTwoWords = books.every((book, index, array) => {
  const wordCount = book.split(" ").length;
  console.log(`Memeriksa buku "${book}" (indeks ${index}): ${wordCount} kata`);
  return wordCount >= 3;
});
console.log(`Semua buku memiliki setidaknya 2 kata: ${allHaveTwoWords}`);