// Line-style SVG icons for the side menu (24x24 grid, stroke-based).

// eslint-disable-next-line react/prop-types
function Icon({children, className = "nav-icon"}) {
    return <svg
        className={`sidenav-svg ${className}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        {children}
    </svg>;
}

export function DashboardIcon(props) {
    return <Icon {...props}>
        <rect x="3" y="3" width="7" height="9" rx="1.5"/>
        <rect x="14" y="3" width="7" height="5" rx="1.5"/>
        <rect x="14" y="12" width="7" height="9" rx="1.5"/>
        <rect x="3" y="16" width="7" height="5" rx="1.5"/>
    </Icon>;
}

export function LibraryIcon(props) {
    return <Icon {...props}>
        <path d="M4 4h3v16H4z"/>
        <path d="M9 4h3v16H9z"/>
        <path d="M14.5 5.2l2.9-.8 3.6 15.3-2.9.8z"/>
        <path d="M4 8h3M9 8h3M4 16h3M9 16h3"/>
    </Icon>;
}

export function BookmarkHeartIcon(props) {
    return <Icon {...props}>
        <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        <path d="M12 13s-3-1.8-3-4a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2.2-3 4-3 4z"/>
    </Icon>;
}

export function ReadingIcon(props) {
    return <Icon {...props}>
        <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/>
        <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>
        <path d="M15 10l1.5 1.5L19.5 8.5"/>
    </Icon>;
}

export function BrandBookIcon(props) {
    return <Icon className="brand-icon" {...props}>
        <path d="M12 7v14"/>
        <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>
    </Icon>;
}
