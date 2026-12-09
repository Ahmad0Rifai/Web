export type EventCategory = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";
export type Category = EventCategory;

export const categories: EventCategory[] = [
    "Seminer",
    "Atölye",
    "Söyleşi",
    "Yarışma",
];

export interface CampusEvent {
    _id: string;
    title: string;
    category: EventCategory;
    date: string; // API format: "GG-AA-YYYY"
    time: string;
    location: string;
    capacity: number;
    description: string;
    owner: string;
    createdAt?: string;
    updatedAt?: string;
}

export type EventPayload = Omit<CampusEvent, "_id" | "owner" | "createdAt" | "updatedAt">;