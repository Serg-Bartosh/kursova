import "./login.css";

export default function Login() {
    return (
        <main className="login-page">
            <div className="login-card fade-in">
                <h2>Вход для тех, кто меняет мир</h2>
                <p>Твоя поддержка может спасти чью-то историю</p>

                <form className="login-form">
                    <input
                        type="text"
                        placeholder="Коли русня горить, вона кричить{Ваше ім'я}"
                        required
                    />

                    <input
                        type="password"
                        placeholder="А Ви їй кричите {Ваш пароль}"
                        required
                    />

                    <button type="submit" className="primary-btn">
                        Войти
                    </button>
                </form>

                <div className="login-extra">
                    <a href="#">Забыли секретный код?</a>
                    <p>
                        Ещё не с нами? <a href="/register">Присоединиться</a>
                    </p>
                </div>
            </div>
        </main>
    );
}
