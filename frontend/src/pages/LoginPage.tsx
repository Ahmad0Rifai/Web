// Ahmad Alrifai — 2121032805
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../api/client";

export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const [apiError, setApiError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return;

        const newErrors: { email?: string; password?: string } = {};
        if (!email.includes("@")) {
            newErrors.email = "Geçerli bir e-posta girin.";
        }
        if (password.length < 6) {
            newErrors.password = "Şifre en az 6 karakter olmalı.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setApiError("");
            return;
        }

        setErrors({});
        setApiError("");
        setSubmitting(true);

        try {
            await login(email.trim(), password);
            navigate("/admin");
        } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 401) {
                setApiError("E-posta ya da şifre hatalı.");
            } else {
                setApiError(getApiErrorMessage(err));
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "0 auto" }}>
            <h2>Giriş Yap</h2>

            {apiError && (
                <p role="alert" className="field-error" style={{ marginBottom: "1rem" }}>
                    {apiError}
                </p>
            )}

            <form className="form event-form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label htmlFor="email">E-posta</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
                <div className="form-field">
                    <label htmlFor="password">Şifre</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        aria-invalid={Boolean(errors.password)}
                    />
                    {errors.password && <span className="field-error">{errors.password}</span>}
                </div>
                <button type="submit" disabled={submitting}>
                    {submitting ? "Giriş yapılıyor..." : "Giriş Yap"}
                </button>
            </form>

            <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <Link to="/register" style={{ color: "#1b7f37" }}>
                    Hesabınız yok mu? Kayıt olun
                </Link>
                <Link to="/forgot-password" style={{ color: "#1b7f37" }}>
                    Şifremi unuttum
                </Link>
            </div>
        </div>
    );
}