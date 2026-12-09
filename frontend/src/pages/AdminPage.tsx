// Ahmad Alrifai — 2121032805
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { getApiErrorMessage } from "../api/client";
import { formatDate } from "../utils/format-date";

export default function AdminPage() {
    const { user } = useAuth();
    const { events, loading, error, deleteEvent } = useEvents();
    const [actionError, setActionError] = useState("");

    const handleDelete = async (id: string) => {
        if (!window.confirm("Bu etkinliği silmek istediğinize emin misiniz?")) {
            return;
        }
        setActionError("");
        try {
            await deleteEvent(id);
        } catch (err) {
            setActionError(getApiErrorMessage(err));
        }
    };

    return (
        <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h2>Etkinlik Yönetimi</h2>
                <Link to="/admin/new" className="button-link" style={{ textDecoration: "none" }}>
                    + Yeni Etkinlik
                </Link>
            </div>

            {actionError && (
                <p role="alert" className="field-error" style={{ marginBottom: "1rem" }}>
                    {actionError}
                </p>
            )}

            {loading && <p>Yükleniyor...</p>}

            {!loading && error && (
                <p role="alert" className="field-error">
                    {error}
                </p>
            )}

            {!loading && !error && (
                <div className="table-responsive">
                    <table className="admin-table">
                        <thead>
                        <tr>
                            <th>Etkinlik Adı</th>
                            <th>Tarih &amp; Saat</th>
                            <th>Kategori</th>
                            <th>İşlemler</th>
                        </tr>
                        </thead>
                        <tbody>
                        {events.map((event) => {
                            const isOwner = Boolean(user && user._id === event.owner);
                            return (
                                <tr key={event._id}>
                                    <td data-label="Etkinlik Adı">{event.title}</td>
                                    <td data-label="Tarih & Saat">
                                        {formatDate(event.date)} - {event.time}
                                    </td>
                                    <td data-label="Kategori">{event.category}</td>
                                    <td data-label="İşlemler">
                                        {isOwner ? (
                                            <>
                                                <Link
                                                    to={`/admin/${event._id}/edit`}
                                                    className="duzenle-btn"
                                                    style={{ marginRight: "10px" }}
                                                >
                                                    Düzenle
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(event._id)}
                                                    className="sil-btn"
                                                    style={{
                                                        backgroundColor: "#dc3545",
                                                        color: "white",
                                                        border: "none",
                                                        padding: "5px 10px",
                                                        borderRadius: "4px",
                                                        cursor: "pointer",
                                                    }}
                                                >
                                                    Sil
                                                </button>
                                            </>
                                        ) : (
                                            <span>Başkasına ait</span>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                        {events.length === 0 && (
                            <tr>
                                <td colSpan={4} style={{ textAlign: "center", padding: "1rem" }}>
                                    Henüz etkinlik yok.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
}