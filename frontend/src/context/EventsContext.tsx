// Ahmad Alrifai — 2121032805
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import * as eventService from "../api/event-service";
import type { EventQueryParams } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import type { CampusEvent, EventPayload } from "../types/campus-event";
import { inputDateToApi } from "../utils/format-date";

interface EventsContextType {
    events: CampusEvent[];
    loading: boolean;
    error: string;
    fetchEvents: (params?: EventQueryParams) => Promise<void>;
    addEvent: (data: EventPayload) => Promise<CampusEvent>;
    updateEvent: (id: string, data: Partial<EventPayload>) => Promise<CampusEvent>;
    deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextType | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
    const [events, setEvents] = useState<CampusEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchEvents = useCallback(async (params?: EventQueryParams) => {
        setLoading(true);
        setError("");
        try {
            const data = await eventService.getEvents(params);
            setEvents(data);
        } catch (err) {
            setError(getApiErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchEvents();
    }, [fetchEvents]);

    const addEvent = async (data: EventPayload) => {
        const payload: EventPayload = {
            ...data,
            capacity: Number(data.capacity),
            date: inputDateToApi(data.date),
        };
        const created = await eventService.createEvent(payload);
        setEvents((prev) => [created, ...prev]);
        return created;
    };

    const updateEvent = async (id: string, data: Partial<EventPayload>) => {
        const payload: Partial<EventPayload> = {
            ...data,
            ...(data.capacity !== undefined ? { capacity: Number(data.capacity) } : {}),
            ...(data.date ? { date: inputDateToApi(data.date) } : {}),
        };
        const updated = await eventService.updateEvent(id, payload);
        setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
        return updated;
    };

    const deleteEvent = async (id: string) => {
        await eventService.deleteEvent(id);
        setEvents((prev) => prev.filter((e) => e._id !== id));
    };

    return (
        <EventsContext.Provider
            value={{ events, loading, error, fetchEvents, addEvent, updateEvent, deleteEvent }}
        >
            {children}
        </EventsContext.Provider>
    );
}

export function useEvents() {
    const context = useContext(EventsContext);
    if (!context) {
        throw new Error("useEvents must be used within an EventsProvider");
    }
    return context;
}