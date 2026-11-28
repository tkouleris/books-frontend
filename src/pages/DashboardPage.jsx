/* eslint-disable react/prop-types */
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {dashboard_data, display_page} from "../utils/http.jsx";
import Header from "../components/Header.jsx";
import SideNav from "../components/SideNav.jsx";
import Footer from "../components/Footer.jsx";
import Display from "../components/Display.jsx";
import {DisplayGridSkeleton, Skeleton} from "../components/Skeleton.jsx";
import '../../public/dist/js/pages/dashboard.js'

function greeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
}

function StatIcon({name}) {
    const paths = {
        library: <>
            <path d="M4 4h3v16H4z"/>
            <path d="M9 4h3v16H9z"/>
            <path d="M14.5 5.2l2.9-.8 3.6 15.3-2.9.8z"/>
        </>,
        reading: <>
            <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/>
            <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>
        </>,
        list: <>
            <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </>,
    };
    return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {paths[name]}
    </svg>;
}

function StatTile({icon, tone, value, label, loading}) {
    return <div className="col-lg-3 col-sm-6 mb-4">
        <div className="stat-tile">
            <span className={"stat-tile-icon is-" + tone}><StatIcon name={icon}/></span>
            <div>
                {loading
                    ? <Skeleton width="60px" height="2rem" style={{marginBottom: 6}}/>
                    : <div className="stat-tile-value">{value}</div>}
                <div className="stat-tile-label">{label}</div>
            </div>
        </div>
    </div>;
}

function ProgressTile({percentage, loading}) {
    const value = Math.max(0, Math.min(100, Number(percentage) || 0));
    const radius = 22;
    const circumference = 2 * Math.PI * radius;
    return <div className="col-lg-3 col-sm-6 mb-4">
        <div className="stat-tile">
            <svg className="stat-ring" viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">
                <circle cx="28" cy="28" r={radius} className="stat-ring-track"/>
                {!loading && <circle cx="28" cy="28" r={radius} className="stat-ring-value"
                                     strokeDasharray={circumference}
                                     strokeDashoffset={circumference * (1 - value / 100)}/>}
            </svg>
            <div>
                {loading
                    ? <Skeleton width="60px" height="2rem" style={{marginBottom: 6}}/>
                    : <div className="stat-tile-value">{value}%</div>}
                <div className="stat-tile-label">Of your library read</div>
            </div>
        </div>
    </div>;
}

function YearChart({labels, data}) {
    const years = labels
        .map((year, i) => ({year: String(year), count: Number(data[i]) || 0}))
        .sort((a, b) => a.year.localeCompare(b.year));

    if (years.length === 0) {
        return <p className="year-chart-empty">Finish a book and your yearly totals will show up here.</p>;
    }

    const max = Math.max(...years.map(y => y.count), 1);
    const best = years.reduce((a, b) => (b.count > a.count ? b : a));
    const total = years.reduce((sum, y) => sum + y.count, 0);
    // A few round gridlines so the bars have a scale to read against.
    const step = Math.max(1, Math.ceil(max / 4));
    const top = step * Math.ceil(max / step);
    const ticks = Array.from({length: Math.floor(top / step) + 1}, (_, i) => i * step);

    return <>
        <div className="year-chart-summary">
            <div><span className="year-chart-summary-value">{total}</span> books read in total</div>
            <div>Best year: <strong>{best.year}</strong> with <strong>{best.count}</strong></div>
        </div>
        <div className="year-chart" aria-hidden="true">
            <div className="year-chart-grid">
                {ticks.map(t => (
                    <div key={t} className="year-chart-gridline" style={{bottom: `${(t / top) * 100}%`}}>
                        <span>{t}</span>
                    </div>
                ))}
            </div>
            <div className="year-chart-bars">
                {years.map(y => (
                    <div key={y.year} className="year-chart-col" tabIndex={0}>
                        <div className="year-chart-track">
                            <div className="year-chart-bar" style={{height: `${(y.count / top) * 100}%`}}>
                                {y.year === best.year && <span className="year-chart-label">{y.count}</span>}
                                <span className="year-chart-tooltip">
                                    <strong>{y.year}</strong> · {y.count} {y.count === 1 ? 'book' : 'books'}
                                </span>
                            </div>
                        </div>
                        <span className="year-chart-year">{y.year}</span>
                    </div>
                ))}
            </div>
        </div>
        <table className="sr-only">
            <caption>Books read per year</caption>
            <thead><tr><th>Year</th><th>Books</th></tr></thead>
            <tbody>{years.map(y => <tr key={y.year}><td>{y.year}</td><td>{y.count}</td></tr>)}</tbody>
        </table>
    </>;
}

function DashboardPage(){
    const navigate = useNavigate();
    const [totalBooks, setTotalBooks] = useState(0)
    const [totalCurrentlyReading, setTotalCurrentlyReading] = useState(0)
    const [totalToRead, setTotalToRead] = useState(0)
    const [readPercentage, setReadPercentage] = useState()
    const [currentlyReadingBooks, setCurrentlyReadingBooks] = useState([])
    const [statsLoading, setStatsLoading] = useState(true)
    const [readingsLoading, setReadingsLoading] = useState(true)
    const [chartData, setChartData] = useState({
        'labels': [],
        'data':[],
    })

    useEffect(() => {
        let bodyElement = document.getElementsByTagName('body')[0];
        bodyElement.className = "hold-transition sidebar-mini layout-fixed";
        document.title = 'Books - Dashboard';

        dashboard_data(window.localStorage.token).then((response)=>{
            setTotalBooks(response.data.data.total_books)
            setTotalCurrentlyReading(response.data.data.total_currently_reading)
            setTotalToRead(response.data.data.total_to_read_books)
            setReadPercentage(response.data.data.read_percentage)
            setChartData(response.data.data.char_data || {labels: [], data: []})
        }).finally(() => setStatsLoading(false))

        display_page(window.localStorage.username).then((response) => {
            if (response.data.data && response.data.data.current_readings) {
                setCurrentlyReadingBooks(response.data.data.current_readings);
            }
        }).finally(() => setReadingsLoading(false));
    }, []);

    const username = window.localStorage.username;
    const today = new Date().toLocaleDateString(undefined, {weekday: 'long', day: 'numeric', month: 'long'});

    return <div className="wrapper">
        <Header/>
        <div className="content-wrapper">
            <div className="content-header">
                <div className="container-fluid">
                    <div className="page-hero">
                        <div>
                            <h1 className="page-hero-title">{greeting()}{username ? `, ${username}` : ''}</h1>
                            <p className="page-hero-subtitle">{today} · here is how your reading is going.</p>
                        </div>
                        <div className="page-hero-actions">
                            <button type="button" className="page-hero-action" onClick={() => navigate('/reading-form')}>
                                <span aria-hidden="true">+</span> New reading
                            </button>
                            <button type="button" className="page-hero-action is-ghost" onClick={() => navigate('/book')}>
                                <span aria-hidden="true">+</span> New book
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <section className="content">
                <div className="container-fluid">
                    <div className="row">
                        <StatTile icon="library" tone="indigo" value={totalBooks}
                                  label="Books in your library" loading={statsLoading}/>
                        <StatTile icon="reading" tone="blue" value={totalCurrentlyReading}
                                  label="Currently reading" loading={statsLoading}/>
                        <StatTile icon="list" tone="amber" value={totalToRead}
                                  label="On your read list" loading={statsLoading}/>
                        <ProgressTile percentage={readPercentage} loading={statsLoading}/>
                    </div>

                    <div className="dashboard-panel">
                        <div className="dashboard-panel-header">
                            <h2 className="dashboard-panel-title">Currently reading</h2>
                            <button type="button" className="dashboard-panel-link" onClick={() => navigate('/readings')}>
                                All readings →
                            </button>
                        </div>
                        {readingsLoading ? (
                            <DisplayGridSkeleton count={3}/>
                        ) : currentlyReadingBooks.length > 0 ? (
                            <div className="row">
                                {currentlyReadingBooks.map((reading, index) => (
                                    <div key={index} className="col-lg-4 col-md-6 mb-4">
                                        <Display reading={reading} isCurrent={true}/>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="dashboard-panel-empty">
                                <p>You are not reading anything right now.</p>
                                <button type="button" className="btn btn-primary" onClick={() => navigate('/to_read')}>
                                    Pick from your read list
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="dashboard-panel">
                        <div className="dashboard-panel-header">
                            <h2 className="dashboard-panel-title">Books read per year</h2>
                        </div>
                        {statsLoading
                            ? <Skeleton height="240px" radius={12}/>
                            : <YearChart labels={chartData.labels || []} data={chartData.data || []}/>}
                    </div>
                </div>
            </section>
        </div>
        <SideNav/>
        <Footer/>
    </div>;
}

export default DashboardPage;
