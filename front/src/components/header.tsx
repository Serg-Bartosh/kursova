import { useState } from "react";
import { Link } from "react-router-dom";
import "./header.css";

export default function Header() {
    const [hidden, setHidden] = useState(false);

    return (
        <>
            <div className="header-toggle">
                <button onClick={() => setHidden(!hidden)}>
                    {hidden ? "▼" : "▲"}
                </button>
            </div>

            <header className={`header ${hidden ? "header-hidden" : ""}`}>
                <Link to="/" className="logo">
                    VolunteerHub
                </Link>

                <nav className="nav">
                    <Link to="/fundraisers">Сборы</Link>
                    <Link to="/logistics_offer">Логісти</Link>
                </nav>

                <div className="auth">
                    <Link to="/login">
                        <button className="login">Логин</button>
                    </Link>
                    <Link to="/registration">
                        <button className="register">Регистрация</button>
                    </Link>
                </div>
            </header>
        </>
    );
}
