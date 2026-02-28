import React from "react";
export default function PieItem({ pie, onEdit, onDelete, onView }) {
    return (
        <div className="pieRow" onClick={() => onView(pie)}>
            <div className="pieMain">
                <div className="pieName">★ {pie.rating}</div>
                <div className="pieName">{pie.name}</div>
                <div className="pieAge">{pie.category}</div>
            </div>
            <div className="pieActions">
                <div className="pieName">{pie.price} р</div>
                <button className="btn" onClick={(e) => {e.stopPropagation(); onEdit(pie)}}>
                    Редактировать
                </button>
                <button className="btn btn--danger" onClick={(e) =>
                    {e.stopPropagation(); onDelete(pie.id)}}>
                    Удалить
                </button>
            </div>
        </div>
    );
}