import Header from "../components/Header.jsx";
import SideNav from "../components/SideNav.jsx";
import Footer from "../components/Footer.jsx";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import {deleteReading, fetchReadings} from "../utils/http.jsx";
import {ReadingGridSkeleton} from "../components/Skeleton.jsx";
import Pagination from "../components/Pagination.jsx";
import {EditIcon, TrashIcon} from "../components/Icons.jsx";

// The API returns ' - ' (or nothing) when a date is not set.
function hasDate(value) {
    return !!value && value.trim() !== '-' && value.trim() !== '';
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
                                        <article className="book-tile">
                                            <div className="book-tile-cover">
                                                {reading.book.image
                                                    ? <img alt={reading.book.title} src={reading.book.image}/>
                                                    : <div className="book-tile-placeholder">{reading.book.title?.charAt(0)}</div>}
                                                <span className={"reading-status " + (finished ? "is-finished" : "is-reading")}>
                                                    {finished ? 'Finished' : 'Reading'}
                                                </span>
                                            </div>
                                            <div className="book-tile-body">
                                                <h3 className="book-tile-title" title={reading.book.title}>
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
                                            <div className="book-tile-actions">
                                                <button type="button" className="book-tile-action"
                                                        onClick={() => goToEditReading(reading.id)}>
                                                    <EditIcon/> Edit
                                                </button>
                                                <button type="button" className="book-tile-action is-danger"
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

                    <Pagination currentPage={currentPage} totalPages={totalPages}
                                onPageChange={goToPage} label="Readings pages"/>
                </div>
            </section>
        </div>
        <SideNav/>
        <Footer/>
    </div>;
}

export default MyReadings
