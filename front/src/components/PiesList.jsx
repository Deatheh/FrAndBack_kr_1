import React from "react";
import PieItem from "./PieItem.jsx";
export default function PiesList({ pies, onEdit, onDelete, onView }) {
    if (!pies.length) {
        return <div className="empty">Пирогов пока нет</div>;
    }
    return (
        <div className="list">
            {pies.map((u) => (
                <PieItem key={u.id} pie={u} onView={onView} onEdit={onEdit} onDelete=
                    {onDelete} />
            ))}
        </div>
    );
}