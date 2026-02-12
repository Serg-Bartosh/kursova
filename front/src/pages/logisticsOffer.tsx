import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./logisticsOffer.css";

export default function LogisticOffers() {
    const [offers, setOffers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("http://localhost:1488/logistic/show/all")
            .then(res => {
                if (!res.ok) throw new Error("Ошибка ответа сервера");
                return res.json();
            })
            .then(data => {
                setOffers(Array.isArray(data) ? data : data.data || []);
                setLoading(false);
            })
            .catch(() => {
                setError("Ошибка загрузки офферов");
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="loading">Загрузка...</div>;
    if (error) return <div className="loading error">{error}</div>;
    if (offers.length === 0) return <div className="loading">Пока нет предложений</div>;

    return (
        <main className="offers-container">
            <div className="offers-header">
                <h1 className="offers-title">Логистические предложения</h1>
                <Link to="/logistics_offer/create">
                    <button className="create-offer-btn">Создать объявление</button>
                </Link>
            </div>

            <div className="offers-list">
                {offers.map(offer => (
                    <div className="offer-card" key={offer._id}>
                        <div className="offer-main">
                            <h2 className="offer-title">{offer.title}</h2>
                            <p className="offer-desc">{offer.description}</p>

                            <div className="offer-info">
                                <span><strong>Район:</strong> {offer.district}</span>
                                <span>
                                    <strong>Цена:</strong>{" "}
                                    {offer.price > 0 ? `${offer.price} ₴` : "Бесплатно"}
                                </span>
                                {offer.deadline && (
                                    <span>
                                        <strong>Срок:</strong>{" "}
                                        {new Date(offer.deadline).toLocaleDateString()}
                                    </span>
                                )}
                            </div>

                            <button className="respond-btn">Откликнуться</button>
                        </div>

                        <div className="offer-author">
                            <div className="author-avatar">
                                {offer.username?.charAt(0).toUpperCase()}
                            </div>
                            <div className="author-info">
                                <span className="author-name">{offer.username}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
