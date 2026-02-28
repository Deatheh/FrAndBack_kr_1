import React, { useEffect, useState } from "react";

export default function PieModal({ open, mode, initialPie, onClose, onSubmit }) {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [cnt, setCnt] = useState("");
    const [rating, setRating] = useState("");
    const [src, setSrc] = useState("");
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        if (!open) return;
        
        setName(initialPie?.name ?? "");
        setCategory(initialPie?.category ?? "");
        setDescription(initialPie?.description ?? "");
        setPrice(initialPie?.price != null ? String(initialPie.price) : "");
        setCnt(initialPie?.cnt != null ? String(initialPie.cnt) : "");
        setRating(initialPie?.rating != null ? String(initialPie.rating) : "");
        setSrc(initialPie?.src ?? "");
        setImageError(false);
    }, [open, initialPie]);

    if (!open) return null;

    const isViewMode = mode === "view";
    const title = mode === "edit" ? "Редактирование пирога" : 
                  mode === "create" ? "Создание пирога" : 
                  "Просмотр пирога";

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (isViewMode) {
            onClose();
            return;
        }

        const trimmedName = name.trim();
        const trimmedCategory = category.trim();
        const trimmedDescription = description.trim();
        const parsedPrice = Number(price);
        const parsedCnt = Number(cnt);
        const parsedRating = Number(rating);
        const trimmedSrc = src.trim();

        if (!trimmedName) {
            alert("Введите название пирога");
            return;
        }

        if (!trimmedCategory) {
            alert("Введите категорию пирога");
            return;
        }

        if (!trimmedDescription) {
            alert("Введите описание пирога");
            return;
        }

        if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
            alert("Введите корректную цену (больше 0)");
            return;
        }

        if (!Number.isInteger(parsedCnt) || parsedCnt < 0) {
            alert("Введите корректное количество (целое число не меньше 0)");
            return;
        }

        if (!Number.isFinite(parsedRating) || parsedRating < 0 || parsedRating > 10) {
            alert("Введите корректный рейтинг (0–10)");
            return;
        }

        if (!trimmedSrc) {
            alert("Введите ссылку на изображение");
            return;
        }

        onSubmit({
            id: initialPie?.id,
            name: trimmedName,
            category: trimmedCategory,
            description: trimmedDescription,
            price: parsedPrice,
            cnt: parsedCnt,
            rating: parsedRating,
            src: trimmedSrc,
        });
    };

    const inputClassName = `input ${isViewMode ? 'input--readonly' : ''}`;

    return (
        <div className="backdrop" onMouseDown={onClose}>
            <div 
                className="modal modal--wide" 
                onMouseDown={(e) => e.stopPropagation()}
                role="dialog" 
                aria-modal="true"
            >
                <div className="modal__header">
                    <div className="modal__title">{title}</div>
                    <button 
                        className="iconBtn" 
                        onClick={onClose} 
                        aria-label="Закрыть"
                    >
                        ✕
                    </button>
                </div>
                
                <form className="form" onSubmit={handleSubmit}>
                    {/* Блок с изображением */}
                    <div className="form__image-section">
                        {isViewMode ? (
                            <div className="image-preview">
                                {src && !imageError ? (
                                    <img 
                                        src={src} 
                                        alt={name}
                                        className="image-preview__img"
                                        onError={() => setImageError(true)}
                                    />
                                ) : (
                                    <div className="image-preview__placeholder">
                                        {imageError ? 'Ошибка загрузки изображения' : 'Нет изображения'}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <label className="label">
                                URL изображения
                                <input
                                    className={inputClassName}
                                    value={src}
                                    onChange={(e) => {
                                        setSrc(e.target.value);
                                        setImageError(false);
                                    }}
                                    placeholder="https://example.com/image.jpg"
                                />
                            </label>
                        )}
                    </div>

                    {/* Основные поля */}
                    <label className="label">
                        Название пирога
                        <input
                            className={inputClassName}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Например, Британский пирог"
                            autoFocus={!isViewMode}
                            readOnly={isViewMode}
                        />
                    </label>

                    <label className="label">
                        Категория
                        <input
                            className={inputClassName}
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            placeholder="Например, Сытные пироги на песочном тесте"
                            readOnly={isViewMode}
                        />
                    </label>

                    <label className="label">
                        Описание
                        <textarea
                            className={`textarea ${isViewMode ? 'textarea--readonly' : ''}`}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="начинка (ингредиенты...) тесто: (ингредиенты...)"
                            rows={5}
                            readOnly={isViewMode}
                        />
                    </label>

                    <div className="form__row">
                        <label className="label">
                            Цена (₽)
                            <input
                                className={inputClassName}
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="1450"
                                min="0"
                                step="1"
                                readOnly={isViewMode}
                            />
                        </label>

                        <label className="label">
                            Количество
                            <input
                                className={inputClassName}
                                type="number"
                                value={cnt}
                                onChange={(e) => setCnt(e.target.value)}
                                placeholder="15"
                                min="0"
                                step="1"
                                readOnly={isViewMode}
                            />
                        </label>

                        <label className="label">
                            Рейтинг
                            <input
                                className={inputClassName}
                                type="number"
                                value={rating}
                                onChange={(e) => setRating(e.target.value)}
                                placeholder="7.7"
                                min="0"
                                max="10"
                                step="0.1"
                                readOnly={isViewMode}
                            />
                        </label>
                    </div>

                    <div className="modal__footer">
                        <button type="button" className="btn" onClick={onClose}>
                            {isViewMode ? "Закрыть" : "Отмена"}
                        </button>
                        {!isViewMode && (
                            <button type="submit" className="btn btn--primary">
                                {mode === "edit" ? "Сохранить" : "Создать"}
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}