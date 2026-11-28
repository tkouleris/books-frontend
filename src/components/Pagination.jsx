/* eslint-disable react/prop-types */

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

export default function Pagination({currentPage, totalPages, onPageChange, label = "Pages"}) {
    if (totalPages <= 1) return null;

    function go(page) {
        if (page < 1 || page > totalPages || page === currentPage) return;
        onPageChange(page);
    }

    return <nav className="page-nav" aria-label={label}>
        <button type="button" className="page-nav-btn"
                disabled={currentPage === 1}
                onClick={() => go(currentPage - 1)}
                aria-label="Previous page">‹</button>
        {pageWindow(currentPage, totalPages).map((page, i) => page === null
            ? <span key={'gap' + i} className="page-nav-gap">…</span>
            : <button type="button" key={page}
                      className={"page-nav-btn" + (page === currentPage ? " is-active" : "")}
                      aria-current={page === currentPage ? 'page' : undefined}
                      onClick={() => go(page)}>{page}</button>
        )}
        <button type="button" className="page-nav-btn"
                disabled={currentPage === totalPages}
                onClick={() => go(currentPage + 1)}
                aria-label="Next page">›</button>
    </nav>;
}
