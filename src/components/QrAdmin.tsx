import React, { useEffect, useState } from 'react';
import { QR_PROMOS_STORAGE_KEY, QrPromo } from '../constants/qr';

const initialForm: QrPromo = {
    title: '',
    description: '',
    badge: 'Promo especial',
    image: '',
};

const QrAdmin = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        return sessionStorage.getItem('qrAdminAuth') === 'true';
    });
    const [credentials, setCredentials] = useState({ user: '', pass: '' });
    const [promos, setPromos] = useState<QrPromo[]>([]);
    const [form, setForm] = useState<QrPromo>(initialForm);
    const [feedback, setFeedback] = useState<string>('');

    useEffect(() => {
        if (!isAuthenticated) return;
        if (typeof window === 'undefined') return;
        const stored = localStorage.getItem(QR_PROMOS_STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) {
                    setPromos(parsed);
                }
            } catch {
                // ignore
            }
        }
    }, [isAuthenticated]);

    const persistPromos = (nextPromos: QrPromo[]) => {
        setPromos(nextPromos);
        if (typeof window !== 'undefined') {
            localStorage.setItem(QR_PROMOS_STORAGE_KEY, JSON.stringify(nextPromos));
            setFeedback('Cambios guardados. Refresca la página QR para verlos reflejados.');
        }
    };

    const handleImageUpload = (file: File | null) => {
        if (!file) {
            setForm((prev) => ({ ...prev, image: '' }));
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            setForm((prev) => ({ ...prev, image: typeof reader.result === 'string' ? reader.result : '' }));
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!form.title || !form.description) {
            setFeedback('Completa al menos el título y la descripción.');
            return;
        }
        persistPromos([...promos, form]);
        setForm(initialForm);
    };

    const handleDelete = (index: number) => {
        const next = promos.filter((_, idx) => idx !== index);
        persistPromos(next);
    };

    const handleAuth = (event: React.FormEvent) => {
        event.preventDefault();
        const isValid = credentials.user === 'promoradori' && credentials.pass === 'R4d0r12025$%';
        if (isValid) {
            sessionStorage.setItem('qrAdminAuth', 'true');
            setIsAuthenticated(true);
        } else {
            setFeedback('Credenciales incorrectas. Inténtalo nuevamente.');
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="qr-admin-page">
                <div className="qr-admin-shell">
                    <header>
                        <img src="/logo2.png" alt="RADORI" />
                        <div>
                            <h1>Acceso al panel QR</h1>
                            <p>Introduce tus credenciales para administrar las promociones.</p>
                        </div>
                    </header>
                    <section className="qr-admin-form card">
                        <form onSubmit={handleAuth}>
                            <div className="form-floating mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    id="authUser"
                                    placeholder="Usuario"
                                    value={credentials.user}
                                    onChange={(e) => setCredentials({ ...credentials, user: e.target.value })}
                                    required
                                />
                                <label htmlFor="authUser">Usuario</label>
                            </div>
                            <div className="form-floating mb-4">
                                <input
                                    type="password"
                                    className="form-control"
                                    id="authPass"
                                    placeholder="Contraseña"
                                    value={credentials.pass}
                                    onChange={(e) => setCredentials({ ...credentials, pass: e.target.value })}
                                    required
                                />
                                <label htmlFor="authPass">Contraseña</label>
                            </div>
                            <button type="submit" className="btn btn-primary w-100">
                                Ingresar
                            </button>
                        </form>
                        {feedback && <p className="qr-admin-feedback mt-3">{feedback}</p>}
                    </section>
                </div>
            </div>
        );
    }

    return (
        <div className="qr-admin-page">
            <div className="qr-admin-shell">
                <header>
                    <img src="/logo2.png" alt="RADORI" />
                    <div>
                        <h1>Panel de promociones QR</h1>
                        <p>Agrega o elimina promociones que verán los clientes que escaneen tu código QR.</p>
                        <a href="/?view=qr" className="btn btn-outline-secondary btn-sm">
                            Ver landing QR
                        </a>
                    </div>
                </header>

                <section className="qr-admin-form card">
                    <h2>Nueva promoción</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-floating mb-3">
                            <input
                                type="text"
                                className="form-control"
                                id="promoTitle"
                                placeholder="Título"
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                required
                            />
                            <label htmlFor="promoTitle">Título</label>
                        </div>
                        <div className="form-floating mb-3">
                            <textarea
                                className="form-control"
                                id="promoDescription"
                                placeholder="Descripción"
                                style={{ height: '120px' }}
                                value={form.description}
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                required
                            ></textarea>
                            <label htmlFor="promoDescription">Descripción</label>
                        </div>
                        <div className="form-floating mb-3">
                            <input
                                type="text"
                                className="form-control"
                                id="promoBadge"
                                placeholder="Etiqueta"
                                value={form.badge}
                                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                            />
                            <label htmlFor="promoBadge">Etiqueta (ej. Promo del mes)</label>
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Imagen (opcional)</label>
                            <input
                                type="file"
                                className="form-control"
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e.target.files?.[0] ?? null)}
                            />
                            {form.image && (
                                <div className="qr-admin-image-preview mt-3">
                                    <img src={form.image} alt="Previsualización" />
                                    <button
                                        type="button"
                                        className="btn btn-link text-danger p-0 ms-3"
                                        onClick={() => handleImageUpload(null)}
                                    >
                                        Quitar imagen
                                    </button>
                                </div>
                            )}
                        </div>
                        <button type="submit" className="btn btn-primary w-100">
                            Guardar promoción
                        </button>
                    </form>
                    {feedback && <p className="qr-admin-feedback">{feedback}</p>}
                </section>

                <section>
                    <h2 className="mb-3">Promociones actuales</h2>
                    <div className="row g-4">
                        {promos.map((promo, index) => (
                            <div className="col-md-6" key={`${promo.title}-${index}`}>
                                <article className="promo-card h-100">
                                    <span className="promo-badge">{promo.badge}</span>
                                    <h3>{promo.title}</h3>
                                    <p>{promo.description}</p>
                                    {promo.image && (
                                        <div className="promo-image">
                                            <img src={promo.image} alt={promo.title} />
                                        </div>
                                    )}
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger btn-sm mt-2"
                                        onClick={() => handleDelete(index)}
                                    >
                                        Eliminar
                                    </button>
                                </article>
                            </div>
                        ))}
                        {!promos.length && <p>No hay promociones guardadas todavía.</p>}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default QrAdmin;
