// Register.jsx
import "./login.css";

export default function Register() {
    return (
        <main className="login-page">
            <div className="login-card fade-in">
                <h2>Присоединяйтесь к тем, кто меняет мир</h2>
                <p>Создайте аккаунт, чтобы поддерживать важные истории</p>

                <form className="login-form">
                    <input
                        type="text"
                        placeholder="Ваше имя"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Ваш email"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Придумайте пароль"
                        required
                    />

                    <button type="submit" className="primary-btn">
                        Зарегистрироваться
                    </button>
                </form>

                <div className="login-extra">
                    <p>
                        Уже с нами? <a href="/login">Войти</a>
                    </p>
                </div>
            </div>
        </main>
    );
}
