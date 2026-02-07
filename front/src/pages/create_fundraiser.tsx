import "./create_fundraiser.css";

export default function CreateFundraiser() {
    return (<main className="fundraiser-page" > <div className="fundraiser-card fade-in" > <h2>Создание сбора средств</h2> <p>Заполните информацию о вашем проекте</p> <form className="fundraiser-form" > <input type="text"
        placeholder="Название сбора"
        required /> <textarea placeholder="Описание проекта"
            required rows={4}
        ></textarea> <input type="number"
            placeholder="Целевая сумма (минимум 1)"
            min="1"
            required /> <input type="text"
                placeholder="Теги (через запятую)"
        /> <input type="date"
            placeholder="Дедлайн"
        /> <button type="submit" className="primary-btn" > Создать сбор </button> </form> </div> </main>);
}