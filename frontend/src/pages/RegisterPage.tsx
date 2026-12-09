// Ahmad Alrifai — 2121032805
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as authService from "../api/auth-service";
import { getApiErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [apiError, setApiError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return;

        const newErrors: Record<string, string> = {};
        if (name.trim().length < 2) newErrors.name = "Ad Soyad en az 2 karakter olmalı.";
        if (!email.includes("@")) newErrors.email = "Geçerli bir e-posta girin.";
        if (password.length < 6) newErrors.password = "Şifre en az 6 karakter olmalı.";
        if (password !== passwordConfirm) newErrors.passwordConfirm = "Şifreler birbiriyle eşleşmiyor.";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setApiError("");
            return;
        }

        setErrors({});
        setApiError("");
        setSubmitting(true);

        try {
            await authService.register({
                name: name.trim(),
                email: email.trim(),
                password,
            });
            await login(email.trim(), password);
            navigate("/admin");
        } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 409) {
                setApiError("Bu e-posta zaten kayıtlı.");
            } else {
                setApiError(getApiErrorMessage(err));
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "0 auto" }}>
            <h2>Kayıt Ol</h2>

            {apiError && (
                <p role="alert" className="field-error" style={{ marginBottom: "1rem" }}>
                    {apiError}
                </p>
            )}

            <form className="form event-form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label htmlFor="name">Ad Soyad</label>
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                </div>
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
                <div className="form-field">
                    <label htmlFor="passwordConfirm">Şifre Tekrar</label>
                    <input
                        id="passwordConfirm"
                        type="password"
                        value={passwordConfirm}
                        onChange={(e) => setPasswordConfirm(e.target.value)}
                        aria-invalid={Boolean(errors.passwordConfirm)}
                    />
                    {errors.passwordConfirm && (
                        <span className="field-error">{errors.passwordConfirm}</span>
                    )}
                </div>
                <button type="submit" disabled={submitting}>
                    {submitting ? "Kaydediliyor..." : "Kayıt Ol"}
                </button>
            </form>

            <p style={{ marginTop: "1rem" }}>
                <Link to="/login" style={{ color: "#1b7f37" }}>
                    Zaten hesabınız var mı? Giriş yapın
                </Link>
            </p>
        </div>
    );
}