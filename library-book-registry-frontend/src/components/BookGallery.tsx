import { useEffect, useState } from "react"
import type { Book } from "../types/Book"

export default function BookGallery() {
    const [books, setBooks] = useState<Book[]>([])

    useEffect(() => {
        const fetchBooks = async () => {
            const response = await fetch("http://localhost:8080/books")
            const data = await response.json()
            setBooks(data)
        }
        fetchBooks()
    }, [])

    return (
        <div style={{ border: "1px solid black", padding: "10px", borderRadius: "10px" }}>
            <h1>Book Gallery</h1>
            {(books.length > 0 ? books.map((book) => (
                <div key={book.id}>
                    <h2>{book.title}</h2>
                    <p>{book.author}</p>
                    <p>{book.genre}</p>
                    <p>{book.pages}</p>
                    <p>{book.publishedYear}</p>
                </div>
            )) : <p>No books found</p>)}
        </div>
    )
}