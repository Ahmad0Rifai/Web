// Ahmad Alrifai — 2121032805
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getEventById } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import EventForm from "../components/forms/EventForm";
import type { CampusEvent } from "../types/campus-event";
import { apiDateToInput } from "../utils/format-date";
import type { EventFormData } from "../utils/validate-event";

export default function EditEventPage() {
    const { id } = useParams();
    const { user } = useAuth();
    const { updateEvent } = useEvents();
    const navigate = useNavigate();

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
                    {error || "Kayıt bulunamadı."}
                </p>
                <Link to="/admin">← Yönetime dön</Link>
            </div>
        );
    }

    if (!user || event.owner !== user._id) {
        return (
            <div>
                <p role="alert" className="field-error">
                    Bu etkinlik size ait değil.
                </p>
                <Link to="/admin">← Yönetime dön</Link>
            </div>
        );
    }

    const initialData: EventFormData = {
        title: event.title,
        category: event.category,
        date: apiDateToInput(event.date),
        time: event.time,
        location: event.location,
        capacity: event.capacity,
        description: event.description,
    };

    const handleSubmit = async (data: EventFormData) => {
        await updateEvent(event._id, data);
        navigate("/admin");
    };

    return (
        <>
            <h2>Etkinliği Güncelle</h2>
            <EventForm initialData={initialData} onSubmit={handleSubmit} submitText="Güncelle" />
        </>
    );
}