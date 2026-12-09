// Ahmad Alrifai — 2121032805
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navigation() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <div className="site-header" style={{ paddingTop: 0 }}>
            <nav aria-label="Ana menü" className="container">
                <NavLink to="/" end>
                    Ana Sayfa
                </NavLink>
                <NavLink to="/events">Etkinlikler</NavLink>

                {user ? (
                    <>
                        <NavLink to="/admin">Yönetim</NavLink>
                        <span className="nav-user" style={{ marginLeft: "auto" }}>
                            {user.name}
                        </span>
                        <button type="button" onClick={handleLogout} className="nav-logout">
                            Çıkış
                        </button>
                    </>
                ) : (
                    <>
                        <NavLink to="/login">Giriş</NavLink>
                        <NavLink to="/register">Kayıt</NavLink>
                    </>
                )}
            </nav>
        </div>
    );
}