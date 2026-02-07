import { useScrollAnimation } from "../useScrollAnimation";
import "./home.css";

export default function Home() {
    useScrollAnimation()
    return (
        <main className="home">

            {/* HERO */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="fade-in">Волонтёрская помощь, которая меняет жизни</h1>
                    <p className="slide-left">
                        Мы объединяем людей, готовых помогать, с теми, кто в этом нуждается.
                        Прозрачно. Быстро. Эффективно.
                    </p>
                    <div className="hero-buttons slide-right">
                        <button className="primary">Создать сбор</button>
                        <button className="secondary">Стать волонтёром</button>
                    </div>
                </div>
            </section>


            {/* ABOUT */}
            <section className="section about">
                <div className="text fade-in slide-left">
                    <h2>О нашей платформе</h2>
                    <p>
                        Мы создаём платформу, которая объединяет людей, готовых помогать, и тех, кто действительно нуждается в поддержке.
                        Наша миссия — сделать волонтёрство, благотворительность и гуманитарную помощь простыми, прозрачными и доступными для каждого.

                        В мире, где ежедневно происходят сложные события, важно, чтобы помощь приходила быстро, точно и к тем, кто в ней нуждается. Мы верим, что современные технологии могут стать мостом между добрыми намерениями и реальными действиями.
                    </p>
                </div>
                <div className="image-container fade-in slide-right">
                    <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433" />
                </div>
            </section>

            <section className="features">
                <div className="card fade-in">
                    <h3>🤝 Волонтёры</h3>
                    <p>Находи людей, готовых помочь в твоём регионе</p>
                </div>
                <div className="card fade-in">
                    <h3>💰 Сборы</h3>
                    <p>Создавай прозрачные сборы средств</p>
                </div>
                <div className="card fade-in">
                    <h3>🚚 Логистика</h3>
                    <p>Организуй доставку помощи в нужные места</p>
                </div>
                <div className="card fade-in">
                    <h3>📊 Статистика</h3>
                    <p>Смотри, как твои действия помогают людям</p>
                </div>
            </section>

            <section className="section mission">
                <div className="image-container fade-in slide-left">
                    <img src="https://images.unsplash.com/photo-1520975916090-3105956dac38" />
                </div>
                <div className="text fade-in slide-right">
                    <h2>Наша миссия</h2>
                    <p>
                        Мы верим, что технологии могут менять мир к лучшему, объединяя людей
                        вокруг добрых дел и создавая безопасные, прозрачные процессы помощи.
                    </p>
                </div>
            </section>

            <section className="cta fade-in">
                <h2>Присоединяйся к нашей платформе</h2>
                <p>
                    Создавай сборы, становись волонтёром и помогай тем, кто в этом нуждается.
                </p>
                <button className="primary">Начать сейчас</button>
            </section>


        </main>
    );
}
