// Ahmad Alrifai — 2121032805
import { useEffect, useState } from "react";
import { getEvents } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import { categories, type CampusEvent, type Category } from "../types/campus-event";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

export default function EventsPage() {
    const [events, setEvents] = useState<CampusEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchText, setSearchText] = useState("");
    const [category, setCategory] = useState<Category | "">("");

    useEffect(() => {
        let active = true;
        setLoading(true);
        setError("");

        getEvents({ search: searchText, category })
            .then((data) => {
                if (active) setEvents(data);
            })
            .catch((err) => {
                if (active) setError(getApiErrorMessage(err));
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [searchText, category]);

    const hasActiveFilter = Boolean(searchText.trim() || category);

    return (
        <>
            <EventFilter
                searchText={searchText}
                category={category}
                categories={categories}
                onSearchChange={setSearchText}
                onCategoryChange={setCategory}
            />

            {loading && <p>Yükleniyor...</p>}

            {!loading && error && (
                <p role="alert" className="field-error">
                    {error}
                </p>
            )}

            {!loading && !error && (
                <>
                    {events.length > 0 && (
                        <p id="sonuc" className="sonuc" role="status" aria-live="polite">
                            {events.length} etkinlik listeleniyor.
                        </p>
                    )}
                    <EventList
                        events={events}
                        emptyText={
                            hasActiveFilter
                                ? "Aramanıza uygun etkinlik bulunamadı."
                                : "Henüz etkinlik yok."
                        }
                    />
                </>
            )}
        </>
    );
}