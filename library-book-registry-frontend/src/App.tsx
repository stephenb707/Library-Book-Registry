import './App.css'
import BookGallery from './components/BookGallery'
import BookList from './components/BookList'
import BookSubmission from './components/BookSubmission'
import Sidebar from './components/Sidebar'

function App() {
  return (
    <>
      <BookGallery />
      <Sidebar />
      <BookList />
      <BookSubmission />
    </>
  )
}

export default App
