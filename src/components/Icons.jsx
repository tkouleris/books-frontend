/* eslint-disable react/prop-types */
// Small stroke-based SVG icons used across the content pages.

function Svg({size = 17, children, fill = "none"}) {
    return <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
    </svg>;
}

export function EditIcon({size}) {
    return <Svg size={size}>
        <path d="M12 20h9"/>
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>
    </Svg>;
}

export function TrashIcon({size}) {
    return <Svg size={size}>
        <path d="M3 6h18"/>
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
        <path d="M10 11v6M14 11v6"/>
    </Svg>;
}

export function HeartIcon({size, filled = false}) {
    return <Svg size={size} fill={filled ? "currentColor" : "none"}>
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>
    </Svg>;
}

export function SearchIcon({size}) {
    return <Svg size={size}>
        <circle cx="11" cy="11" r="7"/>
        <path d="M21 21l-4.3-4.3"/>
    </Svg>;
}

export function GripIcon({size = 20}) {
    return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
        <circle cx="9" cy="6" r="1.6"/>
        <circle cx="15" cy="6" r="1.6"/>
        <circle cx="9" cy="12" r="1.6"/>
        <circle cx="15" cy="12" r="1.6"/>
        <circle cx="9" cy="18" r="1.6"/>
        <circle cx="15" cy="18" r="1.6"/>
    </svg>;
}
