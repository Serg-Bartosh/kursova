import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./create_logistics_offer.css";

export default function CreateLogisticOffer() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        description: "",
        car: "",
        price: 0,
        district: "",
        deadline: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === "price" ? Number(value) : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("http://localhost:3001/logistic/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });

            if (!res.ok) {
                throw new Error("Ошибка создания объявления");
            }

            navigate("/logistics_offer");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="create-page">
            <div className="create-offer-container">
                <h1 className="create-title">
                    Создание логистического предложения
                </h1>

                <form className="create-offer-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="title"
                        placeholder="Заголовок"
                        value={form.title}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Описание"
                        value={form.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="car"
                        placeholder="Транспорт (микроавтобус, авто и т.д.)"
                        value={form.car}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="price"
                        min="0"
                        placeholder="Цена (0 — бесплатно)"
                        value={form.price}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="district"
                        placeholder="Район"
                        value={form.district}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="date"
                        name="deadline"
                        value={form.deadline}
                        onChange={handleChange}
                        required
                    />

                    {error && (
                        <div className="form-error">{error}</div>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Создание..." : "Создать объявление"}
                    </button>
                </form>
            </div>
        </main>
    );
}
