import Book from "./Book";
export default function Library({ books }) {
  return (
    <div>
      <h2>My central Lybrary</h2>
      <p>Books Collection: {books.length}</p>
      <p>Adress :</p>
      <ul>
        {books.map((book) => (
          <Book key={book.id} book={book}></Book>
        ))}
      </ul>
    </div>
  );
}
