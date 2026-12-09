// Ahmad Alrifai — 2121032805
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getEventById } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import EventDetail from "../components/events/EventDetail";

export default function EventDetailPage() {
    const { id } = useParams();
    const [event, setEvent] = useState<CampusEvent | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) {
            setError("Kayıt bulunamadı.");
            setLoading(false);
            return;
        }

        let active = true;
        setLoading(true);
        setError("");

        getEventById(id)
            .then((data) => {
                if (active) setEvent(data);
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
    }, [id]);

    if (loading) {
        return <p>Yükleniyor...</p>;
    }

    if (error || !event) {
        return (
            <div>
                <p role="alert" className="field-error">
                    {error || "Etkinlik bulunamadı."}
                </p>
                <Link className="detail-link" to="/events">
                    ← Listeye dön
                </Link>
            </div>
        );
    }

    return <EventDetail event={event} />;
}