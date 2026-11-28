import Header from "../components/Header.jsx";
import SideNav from "../components/SideNav.jsx";
import Footer from "../components/Footer.jsx";
import {useNavigate} from "react-router-dom";
import {useEffect, useRef, useState} from "react";
import {addToToReadList, deleteBook, deleteFromToReadList, fetchBooks} from "../utils/http.jsx";
import {BookTileGridSkeleton} from "../components/Skeleton.jsx";
import Pagination from "../components/Pagination.jsx";
import {EditIcon, HeartIcon, SearchIcon, TrashIcon} from "../components/Icons.jsx";

function MyBooks() {
    const navigate = useNavigate();

    const [books, setBooks] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [searchInput, setSearchInput] = useState('')
    const [searchTitle, setSearchTitle] = useState('')
    const [loading, setLoading] = useState(true)
    const latestRequest = useRef(0)

    const MIN_SEARCH_LENGTH = 3

    function loadBooks(page, title, showSkeleton = true) {
        const requestId = ++latestRequest.current
        if (showSkeleton) setLoading(true)
        return fetchBooks(window.localStorage.token, page, title).then(res => {
            if (requestId !== latestRequest.current) return
            setBooks(res.data.data.books || [])
            setCurrentPage(res.data.data.current_page)
            setTotalPages(res.data.data.total_pages)
        }).finally(() => {
            if (requestId === latestRequest.current) setLoading(false)
        })
    }

    function applySearch(input) {
        const trimmed = input.trim()
        const term = trimmed.length >= MIN_SEARCH_LENGTH ? trimmed : ''
        if (term === searchTitle) return
        setSearchTitle(term)
        loadBooks(1, term)
    }

    useEffect(() => {
        const timer = setTimeout(() => applySearch(searchInput), 300)
        return () => clearTimeout(timer)
    }, [searchInput]);

    useEffect(() => {
        document.title = 'Books';
        loadBooks(1)
    }, []);


    function goToBookForm() {
        navigate('/book');
    }

    function deleteHandler(book) {
        if (confirm(`Delete "${book.title}" from your library?`)) {
            deleteBook(window.localStorage.token, book.id).then(res => {
                if (res.data.success) {
                    loadBooks(currentPage, searchTitle)
                }
            })
        }
    }

    function goToEditBook(bookId) {
        navigate('/book/' + bookId);
    }

    function goToPage(page) {
        setCurrentPage(page)
        loadBooks(page, searchTitle)
        window.scrollTo({top: 0, behavior: 'smooth'})
    }

    function addToReadListHandler(bookId){
        addToToReadList(window.localStorage.token, bookId).then(() => {
            loadBooks(currentPage, searchTitle, false)
        })
    }

    function removeFromReadListHandler(bookId){
        deleteFromToReadList(window.localStorage.token, bookId).then(() => {
            loadBooks(currentPage, searchTitle, false)
        })
    }

    function toggleReadList(book) {
        if (book.toread) removeFromReadListHandler(book.id)
        else addToReadListHandler(book.id)
    }

    const isSearching = searchTitle !== ''

    return <div className="wrapper">
        <Header/>
        <div className="content-wrapper">
            <div className="content-header">
                <div className="container-fluid">
                    <div className="page-hero">
                        <div>
                            <h1 className="page-hero-title">My Books</h1>
                            <p className="page-hero-subtitle">Your library. Tap the heart to add a book to your read list.</p>
                        </div>
                        <button type="button" onClick={goToBookForm} className="page-hero-action">
                            <span aria-hidden="true">+</span> New book
                        </button>
                        <label className="page-hero-search">
                            <SearchIcon size={18}/>
                            <input type="search"
                                   value={searchInput}
                                   onChange={(e) => setSearchInput(e.target.value)}
                                   onKeyDown={(e) => {
                                       if (e.key === "Enter") applySearch(searchInput);
                                   }}
                                   placeholder={`Search by title (at least ${MIN_SEARCH_LENGTH} characters)`}
                                   aria-label="Search books"/>
                        </label>
                    </div>
                </div>
            </div>
            <section className="content">
                <div className="container-fluid">
                    {loading ? (
                        <div className="row"><BookTileGridSkeleton count={8}/></div>
                    ) : books.length === 0 ? (
                        isSearching ? (
                            <div className="page-empty">
                                <div className="page-empty-icon" aria-hidden="true">🔍</div>
                                <h3>No books match “{searchTitle}”</h3>
                                <p>Try a different title.</p>
                                <button type="button" className="btn btn-primary" onClick={() => setSearchInput('')}>
                                    Clear search
                                </button>
                            </div>
                        ) : (
                            <div className="page-empty">
                                <div className="page-empty-icon" aria-hidden="true">📚</div>
                                <h3>Your library is empty</h3>
                                <p>Add your first book to start tracking what you read.</p>
                                <button type="button" className="btn btn-primary" onClick={goToBookForm}>
                                    Add a book
                                </button>
                            </div>
                        )
                    ) : (
                        <div className="row">
                            {books.map((book) => (
                                <div key={book.id} className="col-xl-3 col-lg-4 col-sm-6 mb-4">
                                    <article className="book-tile">
                                        <div className="book-tile-cover">
                                            {book.image
                                                ? <img alt={book.title} src={book.image}/>
                                                : <div className="book-tile-placeholder">{book.title?.charAt(0)}</div>}
                                            <button type="button"
                                                    className={"book-tile-heart" + (book.toread ? " is-active" : "")}
                                                    onClick={() => toggleReadList(book)}
                                                    aria-pressed={!!book.toread}
                                                    aria-label={book.toread
                                                        ? `Remove ${book.title} from read list`
                                                        : `Add ${book.title} to read list`}
                                                    title={book.toread ? 'On your read list' : 'Add to read list'}>
                                                <HeartIcon size={20} filled={!!book.toread}/>
                                            </button>
                                        </div>
                                        <div className="book-tile-body">
                                            <h3 className="book-tile-title" title={book.title}>{book.title}</h3>
                                            {book.description &&
                                                <p className="book-tile-description">{book.description}</p>}
                                        </div>
                                        <div className="book-tile-actions">
                                            <button type="button" className="book-tile-action"
                                                    onClick={() => goToEditBook(book.id)}>
                                                <EditIcon/> Edit
                                            </button>
                                            <button type="button" className="book-tile-action is-danger"
                                                    onClick={() => deleteHandler(book)}>
                                                <TrashIcon/> Delete
                                            </button>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                    )}

                    <Pagination currentPage={currentPage} totalPages={totalPages}
                                onPageChange={goToPage} label="Books pages"/>
                </div>
            </section>
        </div>
        <SideNav/>
        <Footer/>
    </div>;
}

export default MyBooks;