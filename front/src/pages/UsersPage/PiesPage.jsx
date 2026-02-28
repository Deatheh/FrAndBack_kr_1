import React, { useEffect, useState } from "react";
import "./PiesPage.css";
import PiesList from "../../components/PiesList.jsx";
import PieModal from "../../components/PieModal.jsx";
import { api } from "../../api/index.js"

export default function PiesPage() {
    const [pies, setPies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("create"); // create | edit
    const [editingPie, setEditingPie] = useState(null);

    useEffect(() => {
        loadPies();
    }, []);

    const loadPies = async () => {
        try {
            setLoading(true);
            const data = await api.getPies();
            setPies(data);
        } catch (err) {
            console.error(err);
            alert("Ошибка загрузки пользователей");
        } finally {
            setLoading(false);
        }
    };
    
    
    const openCreate = () => {
        setModalMode("create");
        setEditingPie(null);
        setModalOpen(true);
    };
    const openView = (pie) => {
        setModalMode("view");
        setEditingPie(pie);
        setModalOpen(true);
    };
    const openEdit = (pie) => {
        setModalMode("edit");
        setEditingPie(pie);
        setModalOpen(true);
    };
    const closeModal = () => {
        setModalOpen(false);
        setEditingPie(null);
    };
    const handleDelete = async (id) => {
        const ok = window.confirm("Удалить пирог?");
        if (!ok) return;
        try {
            await api.deletePie(id);
            setPies((prev) => prev.filter((u) => u.id !== id));
        } catch (err) {
            console.error(err);
            alert("Ошибка удаления пирога");
        }
    };
    const handleSubmitModal = async (payload) => {
        try {
            if (modalMode === "create") {
                const newPie = await api.createPie(payload);
                setPies((prev) => [...prev, newPie]);
            } else {
                const updatedPie = await api.updatePie(payload.id, payload);
                setPies((prev) =>
                    prev.map((u) => (u.id === payload.id ? updatedPie : u))
                );
            }
            closeModal();
        } catch (err) {
            console.error(err);
            alert("Ошибка сохранения пирога");
        }
    };
    return (
        <div className="page">
            <header className="header">
                <div className="header__inner">
                    <div className="brand">Pies App</div>
                    <div className="header__right">React</div>
                </div> </header>
            <main className="main">
                <div className="container">
                    <div className="toolbar">
                        <h1 className="title">Пироги</h1>
                        <button className="btn btn--primary" onClick=
                            {openCreate}>
                            + Создать
                        </button>
                    </div>
                    {loading ? (
                        <div className="empty">Загрузка...</div>
                    ) : (
                        <PiesList
                            pies={pies}
                            onView={openView}
                            onEdit={openEdit}
                            onDelete={handleDelete}
                        />
                    )}
                </div>
            </main>
            <footer className="footer">
                <div className="footer__inner">
                    © {new Date().getFullYear()} Pies App
                </div>
            </footer>
            <PieModal open={modalOpen}
                mode={modalMode}
                initialPie={editingPie}
                onClose={closeModal}
                onSubmit={handleSubmitModal}
            />
        </div>);
}