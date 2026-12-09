import { apiClient } from "./client";
import type { CampusEvent, EventPayload } from "../types/campus-event";

export interface EventQueryParams {
    search?: string;
    category?: string;
}

export async function getEvents(params?: EventQueryParams): Promise<CampusEvent[]> {
    const query: Record<string, string> = {};
    if (params?.search?.trim()) query.search = params.search.trim();
    if (params?.category && params.category !== "Tümü") query.category = params.category;

    const { data } = await apiClient.get<CampusEvent[]>("/events", { params: query });
    return data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
    const { data } = await apiClient.get<CampusEvent[]>("/events/upcoming");
    return data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
    const { data } = await apiClient.get<CampusEvent>(`/events/${id}`);
    return data;
}

export async function createEvent(payload: EventPayload): Promise<CampusEvent> {
    const { data } = await apiClient.post<CampusEvent>("/events", payload);
    return data;
}

export async function updateEvent(
    id: string,
    payload: Partial<EventPayload>
): Promise<CampusEvent> {
    const { data } = await apiClient.patch<CampusEvent>(`/events/${id}`, payload);
    return data;
}

export async function deleteEvent(id: string): Promise<void> {
    await apiClient.delete(`/events/${id}`);
}