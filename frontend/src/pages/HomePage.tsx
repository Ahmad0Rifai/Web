// Ahmad Alrifai — 2121032805
import { useEffect, useState } from "react";
import { getUpcomingEvents } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import EventList from "../components/events/EventList";

export default function HomePage() {
    const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        getUpcomingEvents()
            .then((data) => {
                if (active) setUpcoming(data.slice(0, 2));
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
    }, []);

    return (
        <>
            <h2 id="yaklasan-baslik">Yaklaşan 2 Etkinlik</h2>
            {loading && <p>Yükleniyor...</p>}
            {!loading && error && (
                <p role="alert" className="field-error">
                    {error}
                </p>
            )}
            {!loading && !error && (
                <EventList events={upcoming} emptyText="Henüz etkinlik yok." />
            )}
        </>
    );
}