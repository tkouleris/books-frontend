// Reusable skeleton placeholders shown while page data is loading.

export function Skeleton({width = '100%', height = '1rem', radius = 6, className = '', style = {}}) {
    return <span
        className={'skeleton ' + className}
        aria-hidden="true"
        style={{width, height, borderRadius: radius, ...style}}
    />;
}

// Card used on MyBooks / MyReadings grids.
export function BookCardSkeleton({withDates = false}) {
    return <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
        <div className="card h-100 shadow-sm border-0 skeleton-card">
            <div className="card-header bg-transparent border-0 pt-3">
                <Skeleton width="70%" height="1.25rem"/>
            </div>
            <div className="card-body py-0">
                <Skeleton height="300px" radius={4}/>
            </div>
            <div className="card-footer bg-transparent border-0 pt-3">
                {withDates && <>
                    <Skeleton width="60%" height="0.8rem" style={{marginBottom: 8}}/>
                    <Skeleton width="50%" height="0.8rem" style={{marginBottom: 16}}/>
                </>}
                <div className="d-flex justify-content-between">
                    <Skeleton width="70px" height="31px"/>
                    <Skeleton width="80px" height="31px"/>
                </div>
            </div>
        </div>
    </div>;
}

export function BookGridSkeleton({count = 8, withDates = false}) {
    return <>
        {Array.from({length: count}, (_, i) => <BookCardSkeleton key={i} withDates={withDates}/>)}
    </>;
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

// Row in the "Read List" page.
export function ListItemSkeleton() {
    return <li className="skeleton-list-item" style={{
        padding: 10,
        marginBottom: 8,
        background: 'white',
        borderRadius: 5,
        boxShadow: '0px 2px 5px rgba(0,0,0,0.2)',
        listStyle: 'none',
    }}>
        <div className="d-flex">
            <Skeleton width="100px" height="150px" radius={4} style={{flexShrink: 0}}/>
            <div className="flex-grow-1" style={{paddingLeft: 16}}>
                <Skeleton width="50%" height="1.8rem" style={{marginBottom: 14}}/>
                <Skeleton height="0.9rem" style={{marginBottom: 6}}/>
                <Skeleton height="0.9rem" style={{marginBottom: 6}}/>
                <Skeleton width="70%" height="0.9rem"/>
            </div>
        </div>
    </li>;
}
