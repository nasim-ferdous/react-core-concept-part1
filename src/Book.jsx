export default function Book({ book }) {
  console.log(book);

  return (
    <li>
      Book Name: {book.name} Book Price: {book.price}
    </li>
  );
}
