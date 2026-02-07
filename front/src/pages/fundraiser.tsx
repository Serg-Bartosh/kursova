import { useEffect, useState } from "react";
import "./fundraiser.css";

export default function Fundraisers() {
    const [fundraisers, setFundraisers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("http://localhost:3001/fundraiser/show/all")
            .then(res => {
                if (!res.ok) {
                    throw new Error("Ошибка ответа сервера");
                }
                return res.json();
            })
            .then(data => {
                const list = Array.isArray(data) ? data : data.data;
                setFundraisers(list || []);
                setLoading(false);
            })
            .catch(err => {
                console.error("Ошибка загрузки сборов:", err);
                setError("Не удалось загрузить сборы");
                setLoading(false);
            });
    }, []);

    if (loading) return <p className="loading">Загрузка сборов...</p>;
    if (error) return <p className="loading error">{error}</p>;
    if (fundraisers.length === 0) return <p className="loading">Пока нет активных сборов</p>;

    return (
        <main className="fundraisers-page">
            <div className="fundraisers-wrapper">
                <h2 className="page-title">Активные сборы</h2>

                <div className="create-btn-wrapper">
                    <a href="/create_fundraiser">
                        <button className="create-btn">➕ Создать сбор</button>
                    </a>
                </div>

                <div className="fundraisers-grid">
                    {fundraisers.map(fund => {
                        const goal = fund.goalAmount || 1;
                        const collected = fund.collectedAmount || 0;
                        const progress = Math.min((collected / goal) * 100, 100);

                        return (
                            <div key={fund._id || fund.id} className="fund-card fade-in">
                                <h3>{fund.title || "Без названия"}</h3>
                                <p className="description">{fund.description || "Описание отсутствует"}</p>

                                <div className="meta">
                                    <span>🎯 {collected} / {goal} ₴</span>
                                    {fund.deadline && (
                                        <span>⏳ До: {new Date(fund.deadline).toLocaleDateString()}</span>
                                    )}
                                </div>

                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                                </div>

                                {Array.isArray(fund.tags) && fund.tags.length > 0 && (
                                    <div className="tags">
                                        {fund.tags.map((tag, i) => (
                                            <span key={i} className="tag">#{tag}</span>
                                        ))}
                                    </div>
                                )}

                                <button className="primary-btn">Поддержать</button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </main>
    );
}
