import { Link } from "react-router-dom";
import "./header.css";

export default function Header() {
    return (
        <header className="header">
            <div className="logo">VolunteerHub</div>

            <nav className="nav">
                <a href="/fundraisers">Сборы</a>
                <a href="/logistics_offer">Логісти</a>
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
    );
}
