import { useState } from "react"

export default function BookSubmission() {
    const [title, setTitle] = useState<string>("")
    const [author, setAuthor] = useState<string>("")
    const [genre, setGenre] = useState<string>("")
    const [pages, setPages] = useState<number>()
    const [publishedYear, setPublishedYear] = useState<number>()

    const handleSubmit = async () => {
        try {
            await fetch("http://localhost:8080/books", {
                method: "POST",
                body: JSON.stringify({ title, author, genre, pages, publishedYear }),
            })
        } catch (error) {
            console.error(error)
        }
    }
    
    return (
        <div style={{ border: "1px solid black", padding: "10px", borderRadius: "10px" }}>
            <h1>Book Submission</h1>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "row", gap: "10px" }}>
                <h5>Title</h5>
                <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
                <h5>Author</h5>
                <input type="text" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
                <h5>Genre</h5>
                <input type="text" placeholder="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} />
                <h5>Pages</h5>
                <input type="number" placeholder="Pages" value={pages} onChange={(e) => setPages(Number(e.target.value))} />
                <h5>Published Year</h5>
                <input type="number" placeholder="Published Year" value={publishedYear} onChange={(e) => setPublishedYear(Number(e.target.value))} />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}