/* eslint-disable react/prop-types */
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {
    DndContext,
    closestCenter,
    useSensor,
    PointerSensor,
    TouchSensor,
    KeyboardSensor,
    useSensors
} from "@dnd-kit/core";
import {
    SortableContext,
    verticalListSortingStrategy,
    arrayMove,
    useSortable,
    sortableKeyboardCoordinates
} from "@dnd-kit/sortable";
import {CSS} from "@dnd-kit/utilities";
import Header from "../components/Header.jsx";
import SideNav from "../components/SideNav.jsx";
import Footer from "../components/Footer.jsx";
import {deleteFromToReadList, fetchToReadList, reorderToReadList} from "../utils/http.jsx";
import {ListItemSkeleton} from "../components/Skeleton.jsx";


function GripIcon() {
    return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <circle cx="9" cy="6" r="1.6"/>
        <circle cx="15" cy="6" r="1.6"/>
        <circle cx="9" cy="12" r="1.6"/>
        <circle cx="15" cy="12" r="1.6"/>
        <circle cx="9" cy="18" r="1.6"/>
        <circle cx="15" cy="18" r="1.6"/>
    </svg>;
}

function TrashIcon() {
    return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6h18"/>
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
        <path d="M10 11v6M14 11v6"/>
    </svg>;
}

function SortableItem({item, position, onRemove}) {
    const {
        attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging
    } = useSortable({id: item.id});

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <li ref={setNodeRef} style={style}
            className={"toread-item" + (isDragging ? " is-dragging" : "")}>
            <button type="button"
                    ref={setActivatorNodeRef}
                    className="toread-handle"
                    aria-label={`Reorder ${item.book.title}`}
                    title="Drag to reorder"
                    {...attributes} {...listeners}>
                <GripIcon/>
            </button>

            <span className={"toread-rank" + (position === 1 ? " is-next" : "")}>{position}</span>

            <div className="toread-cover">
                {item.book.image
                    ? <img src={item.book.image} alt={item.book.title}/>
                    : <div className="toread-cover-placeholder">{item.book.title?.charAt(0)}</div>}
            </div>

            <div className="toread-body">
                {position === 1 && <span className="toread-next-badge">Up next</span>}
                <h3 className="toread-title" title={item.book.title}>{item.book.title}</h3>
                {item.book.description &&
                    <p className="toread-description">{item.book.description}</p>}
            </div>

            <button type="button"
                    className="toread-remove"
                    onClick={() => onRemove(item)}
                    aria-label={`Remove ${item.book.title} from reading list`}
                    title="Remove from list">
                <TrashIcon/>
            </button>
        </li>
    );
}

export default function DragDropList() {
    const navigate = useNavigate();
    const sensors = useSensors(
        useSensor(PointerSensor, {activationConstraint: {distance: 4}}),
        useSensor(TouchSensor, {activationConstraint: {delay: 150, tolerance: 5}}),
        useSensor(KeyboardSensor, {coordinateGetter: sortableKeyboardCoordinates})
    );
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        document.title = 'Books - Reading List';
        fetchToReadList(window.localStorage.token).then(response => {
            setItems(response.data.data || [])
        }).finally(() => setLoading(false))
    }, []);

    const handleDragEnd = (event) => {
        const {active, over} = event;
        if (!over || active.id === over.id) return;

        // Optimistic update so the card doesn't jump back while the request is in flight.
        setItems(prev => {
            const from = prev.findIndex(i => i.id === active.id);
            const to = prev.findIndex(i => i.id === over.id);
            return arrayMove(prev, from, to);
        });
        reorderToReadList(window.localStorage.token, active.id, over.id).then(result => {
            if (Array.isArray(result.data)) setItems(result.data)
        })
    };

    const handleRemove = (item) => {
        if (!window.confirm(`Remove "${item.book.title}" from your reading list?`)) return;
        deleteFromToReadList(window.localStorage.token, item.book.id).then((response) => {
            setItems(response.data.data || [])
        })
    };

    return <div className="wrapper">
        <Header/>

        <div className="content-wrapper">
            <div className="content-header">
                <div className="container-fluid">
                    <div className="toread-hero">
                        <div>
                            <h1 className="toread-hero-title">Read List</h1>
                            <p className="toread-hero-subtitle">
                                Drag books to set the order you want to read them in.
                            </p>
                        </div>
                        {!loading && items.length > 0 && <div className="toread-hero-count">
                            <span className="toread-hero-count-number">{items.length}</span>
                            <span className="toread-hero-count-label">{items.length === 1 ? 'book' : 'books'} queued</span>
                        </div>}
                    </div>
                </div>
            </div>
            <section className="content">
                <div className="container-fluid">
                    {loading ? (
                        <ol className="toread-list">
                            {Array.from({length: 4}, (_, i) => <ListItemSkeleton key={i}/>)}
                        </ol>
                    ) : items.length === 0 ? (
                        <div className="toread-empty">
                            <div className="toread-empty-icon" aria-hidden="true">📚</div>
                            <h3>Your reading list is empty</h3>
                            <p>Add books from your library to plan what to read next.</p>
                            <button type="button" className="btn btn-primary" onClick={() => navigate('/books')}>
                                Browse my books
                            </button>
                        </div>
                    ) : (
                        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd} sensors={sensors}>
                            <SortableContext items={items} strategy={verticalListSortingStrategy}>
                                <ol className="toread-list">
                                    {items.map((item, index) => (
                                        <SortableItem key={item.id} item={item} position={index + 1}
                                                      onRemove={handleRemove}/>
                                    ))}
                                </ol>
                            </SortableContext>
                        </DndContext>
                    )}
                </div>
            </section>
        </div>

        <SideNav/>
        <Footer/>
    </div>;
}
