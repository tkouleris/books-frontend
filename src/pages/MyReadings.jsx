import Header from "../components/Header.jsx";
import SideNav from "../components/SideNav.jsx";
import Footer from "../components/Footer.jsx";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import {deleteReading, fetchReadings} from "../utils/http.jsx";
import {ReadingGridSkeleton} from "../components/Skeleton.jsx";

// The API returns ' - ' (or nothing) when a date is not set.
function hasDate(value) {
    return !!value && value.trim() !== '-' && value.trim() !== '';
}

// Page numbers to show around the current page, with null as an ellipsis.
function pageWindow(current, total) {
    const pages = new Set([1, total, current - 1, current, current + 1]);
    const sorted = [...pages].filter(p => p >= 1 && p <= total).sort((a, b) => a - b);
    const result = [];
    sorted.forEach((p, i) => {
        if (i > 0 && p - sorted[i - 1] > 1) result.push(null);
        result.push(p);
    });
    return result;
}

function EditIcon() {
    return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20h9"/>
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>
    </svg>;
}

function TrashIcon() {
    return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6h18"/>
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
        <path d="M10 11v6M14 11v6"/>
    </svg>;
}

function MyReadings(){
    const navigate = useNavigate();
    const [readings, setReadings] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [loading, setLoading] = useState(true)

    function loadReadings(page) {
        setLoading(true)
        return fetchReadings(window.localStorage.token, page).then(res => {
            setReadings(res.data.data.readings || [])
            setCurrentPage(res.data.data.current_page)
            setTotalPages(res.data.data.total_pages)
        }).finally(() => setLoading(false))
    }

    useEffect(() => {
        document.title = 'Books - My Readings';
        loadReadings(currentPage)
    }, []);

    function deleteHandler(reading) {
        if (confirm(`Delete your reading of "${reading.book.title}"?`)) {
            deleteReading(window.localStorage.token, reading.id).then(res => {
                if (res.data.success) {
                    loadReadings(currentPage)
                }
            })
        }
    }

    function goToEditReading(readId) {
        navigate('/reading-form/' + readId);
    }

    function goToReadingsForm(){
        navigate('/reading-form');
    }

    function goToPage(page) {
        if (page < 1 || page > totalPages || page === currentPage) return;
        setCurrentPage(page)
        loadReadings(page)
        window.scrollTo({top: 0, behavior: 'smooth'})
    }

    return <div className="wrapper">
        <Header/>
        <div className="content-wrapper">
            <div className="content-header">
                <div className="container-fluid">
                    <div className="page-hero">
                        <div>
                            <h1 className="page-hero-title">My Readings</h1>
                            <p className="page-hero-subtitle">Every book you have started, and when you finished it.</p>
                        </div>
                        <button type="button" onClick={goToReadingsForm} className="page-hero-action">
                            <span aria-hidden="true">+</span> New reading
                        </button>
                    </div>
                </div>
            </div>
            <section className="content">
                <div className="container-fluid">
                    {loading ? (
                        <div className="row"><ReadingGridSkeleton count={8}/></div>
                    ) : readings.length === 0 ? (
                        <div className="page-empty">
                            <div className="page-empty-icon" aria-hidden="true">📖</div>
                            <h3>No readings yet</h3>
                            <p>Log the first book you start reading to begin your history.</p>
                            <button type="button" className="btn btn-primary" onClick={goToReadingsForm}>
                                Add a reading
                            </button>
                        </div>
                    ) : (
                        <div className="row">
                            {readings.map((reading) => {
                                const finished = hasDate(reading.ended);
                                return (
                                    <div key={reading.id} className="col-xl-3 col-lg-4 col-sm-6 mb-4">
                                        <article className="reading-card">
                                            <div className="reading-card-cover">
                                                {reading.book.image
                                                    ? <img alt={reading.book.title} src={reading.book.image}/>
                                                    : <div className="reading-card-placeholder">{reading.book.title?.charAt(0)}</div>}
                                                <span className={"reading-status " + (finished ? "is-finished" : "is-reading")}>
                                                    {finished ? 'Finished' : 'Reading'}
                                                </span>
                                            </div>
                                            <div className="reading-card-body">
                                                <h3 className="reading-card-title" title={reading.book.title}>
                                                    {reading.book.title}
                                                </h3>
                                                <ul className="reading-dates">
                                                    <li>
                                                        <span className="reading-dates-label">Started</span>
                                                        <span className="reading-dates-value">
                                                            {hasDate(reading.started) ? reading.started : '—'}
                                                        </span>
                                                    </li>
                                                    <li>
                                                        <span className="reading-dates-label">Finished</span>
                                                        <span className={"reading-dates-value" + (finished ? "" : " is-pending")}>
                                                            {finished ? reading.ended : 'In progress'}
                                                        </span>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="reading-card-actions">
                                                <button type="button" className="reading-action"
                                                        onClick={() => goToEditReading(reading.id)}>
                                                    <EditIcon/> Edit
                                                </button>
                                                <button type="button" className="reading-action is-danger"
                                                        onClick={() => deleteHandler(reading)}>
                                                    <TrashIcon/> Delete
                                                </button>
                                            </div>
                                        </article>
                                    </div>
                                )
                            })}
                        </div>
                    )}

                    {totalPages > 1 && (
                        <nav className="reading-pagination" aria-label="Readings pages">
                            <button type="button" className="reading-page"
                                    disabled={currentPage === 1}
                                    onClick={() => goToPage(currentPage - 1)}
                                    aria-label="Previous page">‹</button>
                            {pageWindow(currentPage, totalPages).map((page, i) => page === null
                                ? <span key={'gap' + i} className="reading-page-gap">…</span>
                                : <button type="button" key={page}
                                          className={"reading-page" + (page === currentPage ? " is-active" : "")}
                                          aria-current={page === currentPage ? 'page' : undefined}
                                          onClick={() => goToPage(page)}>{page}</button>
                            )}
                            <button type="button" className="reading-page"
                                    disabled={currentPage === totalPages}
                                    onClick={() => goToPage(currentPage + 1)}
                                    aria-label="Next page">›</button>
                        </nav>
                    )}
                </div>
            </section>
        </div>
        <SideNav/>
        <Footer/>
    </div>;
}

export default MyReadings
