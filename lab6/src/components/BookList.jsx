
import React, { useState, useEffect } from "react";

function BookList() {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError]= useState(null)

    useEffect(() =>{
        fetch ('https://openlibrary.org/search.json?q=javascript')
        .then ((res) => res.json())
        .then((data) => {
            setBooks(data.docs.slice(0, 15 ));
            setLoading(false);
        })
        .catch((err) => {
            setError(err.message);
            setLoading(false);
        });
    }, [])

    if (loading) return <p>Завантаження книг...</p>
    if (error) return <p>Помилка: {error}</p>

    return(
        <div>
            <h2>Library</h2>
            <ul>
                {books.map((book) => (
                    <li key={book.key}>
                        <strong>{book.title}</strong> - {book.author_name ? book.author_name.join(", ") : "Невідомий автор"}
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default BookList;