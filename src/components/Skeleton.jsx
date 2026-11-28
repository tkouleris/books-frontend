// Reusable skeleton placeholders shown while page data is loading.

export function Skeleton({width = '100%', height = '1rem', radius = 6, className = '', style = {}}) {
    return <span
        className={'skeleton ' + className}
        aria-hidden="true"
        style={{width, height, borderRadius: radius, ...style}}
    />;
}

// Matches the Display component (modern-book-card).
export function DisplayCardSkeleton() {
    return <div className="modern-book-card skeleton-card">
        <Skeleton height="280px" radius={0}/>
        <div className="book-card-content">
            <Skeleton width="75%" height="1.4rem" style={{marginBottom: 12}}/>
            <Skeleton height="0.85rem" style={{marginBottom: 6}}/>
            <Skeleton height="0.85rem" style={{marginBottom: 6}}/>
            <Skeleton width="60%" height="0.85rem" style={{marginBottom: 16}}/>
            <div className="d-flex justify-content-between">
                <Skeleton width="35%" height="0.8rem"/>
                <Skeleton width="35%" height="0.8rem"/>
            </div>
        </div>
    </div>;
}

export function DisplayGridSkeleton({count = 3}) {
    return <div className="row">
        {Array.from({length: count}, (_, i) => (
            <div key={i} className="col-lg-4 col-md-6 mb-4">
                <DisplayCardSkeleton/>
            </div>
        ))}
    </div>;
}

// Generic form body: label + input rows.
export function FormSkeleton({fields = 3, withImage = false}) {
    return <div className="card-body">
        {Array.from({length: fields}, (_, i) => (
            <div key={i} className="form-group">
                <Skeleton width="120px" height="0.9rem" style={{marginBottom: 8}}/>
                <Skeleton height="38px"/>
            </div>
        ))}
        {withImage && <div className="form-group">
            <Skeleton width="120px" height="0.9rem" style={{marginBottom: 8}}/>
            <Skeleton width="300px" height="300px" radius={4} style={{maxWidth: '100%'}}/>
        </div>}
    </div>;
}

// Row in the "Read List" page (matches .toread-item).
export function ListItemSkeleton() {
    return <li className="toread-item skeleton-card">
        <span style={{width: 32, flexShrink: 0}}/>
        <Skeleton width="34px" height="34px" radius="50%" style={{flexShrink: 0}}/>
        <Skeleton width="80px" height="120px" radius={6} style={{flexShrink: 0}}/>
        <div className="toread-body">
            <Skeleton width="50%" height="1.3rem" style={{marginBottom: 12}}/>
            <Skeleton height="0.85rem" style={{marginBottom: 6}}/>
            <Skeleton height="0.85rem" style={{marginBottom: 6}}/>
            <Skeleton width="70%" height="0.85rem"/>
        </div>
    </li>;
}

// Card used on the My Readings grid (matches .book-tile).
export function ReadingCardSkeleton() {
    return <div className="col-xl-3 col-lg-4 col-sm-6 mb-4">
        <div className="book-tile skeleton-card">
            <Skeleton height="280px" radius={0}/>
            <div className="book-tile-body">
                <Skeleton width="70%" height="1.2rem" style={{marginBottom: 14}}/>
                <Skeleton height="0.85rem" style={{marginBottom: 10}}/>
                <Skeleton height="0.85rem" style={{marginBottom: 6}}/>
            </div>
            <div className="book-tile-actions" style={{padding: '0.7rem 1.1rem', gap: 16}}>
                <Skeleton height="1.1rem"/>
                <Skeleton height="1.1rem"/>
            </div>
        </div>
    </div>;
}

// Card used on the My Books grid (book tile with a description).
export function BookTileSkeleton() {
    return <div className="col-xl-3 col-lg-4 col-sm-6 mb-4">
        <div className="book-tile skeleton-card">
            <Skeleton height="280px" radius={0}/>
            <div className="book-tile-body">
                <Skeleton width="70%" height="1.2rem" style={{marginBottom: 14}}/>
                <Skeleton height="0.8rem" style={{marginBottom: 6}}/>
                <Skeleton width="60%" height="0.8rem" style={{marginBottom: 6}}/>
            </div>
            <div className="book-tile-actions" style={{padding: '0.7rem 1.1rem', gap: 16}}>
                <Skeleton height="1.1rem"/>
                <Skeleton height="1.1rem"/>
            </div>
        </div>
    </div>;
}

export function BookTileGridSkeleton({count = 8}) {
    return <>
        {Array.from({length: count}, (_, i) => <BookTileSkeleton key={i}/>)}
    </>;
}

export function ReadingGridSkeleton({count = 8}) {
    return <>
        {Array.from({length: count}, (_, i) => <ReadingCardSkeleton key={i}/>)}
    </>;
}
