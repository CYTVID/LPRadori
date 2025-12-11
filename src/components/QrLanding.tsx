import React, { useEffect, useState } from 'react';
import Services from './Services';
import { QR_PROMOS_STORAGE_KEY, QrPromo } from '../constants/qr';

const defaultPromos: QrPromo[] = [
    {
        title: 'Servicio de radiador + flushing',
        description: 'Incluye prueba de presión, limpieza química y mano de obra especializada.',
        badge: 'Promo del mes',
    },
    {
        title: 'Diagnóstico HVAC + recarga',
        description: 'Revisión de fugas, escáner y recarga ecológica con 10% de descuento.',
        badge: 'Clientes QR',
    },
];

const QrLanding = () => {
    const [promos, setPromos] = useState<QrPromo[]>(defaultPromos);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        try {
            const stored = localStorage.getItem(QR_PROMOS_STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed) && parsed.length) {
                    setPromos(parsed);
                }
            }
        } catch (error) {
            console.error('Error al leer promociones QR', error);
        }
    }, []);

    return (
        <div className="qr-landing">
            <header className="qr-hero text-center">
                <div className="container">
                    <div className="qr-logo-wrapper">
                        <img src="/logo2.png" alt="RADORI" className="qr-logo" />
                    </div>
                    <span className="section-eyebrow qr-eyebrow">Clientes QR</span>
                    <div className="qr-scroll-hint" aria-hidden="true">
                        <span>Desplázate para ver los servicios</span>
                        <i className="bi bi-arrow-down-short"></i>
                    </div>
                    <h1>Servicios inmediatos para tu sistema de enfriamiento</h1>
                    <p>
                        Presenta esta pantalla en el taller y accede a la atención prioritaria. Elige el servicio que necesitas y agenda en el momento.
                    </p>
                    <a href="tel:5556004245" className="btn btn-primary">
                        Llamar al 55 5600 4245
                    </a>
                    <a href="/" className="btn btn-outline-secondary ms-lg-3 mt-3 mt-lg-0">
                        Ver sitio completo
                    </a>
                </div>
            </header>

            <main>
                <Services />

                <section className="qr-promos py-5">
                    <div className="container">
                        <div className="text-center mb-4">
                            <span className="section-eyebrow">Promociones del mes</span>
                            <h2 className="section-title">Beneficios exclusivos para clientes QR</h2>
                            <p className="section-description">
                                Muestra esta página en recepción para activar la promoción disponible. Cupo limitado por día.
                            </p>
                        </div>
                        <div className="row g-4">
                            {promos.map((promo) => (
                                <div className="col-md-6" key={promo.title}>
                                    <article className="promo-card h-100">
                                        <span className="promo-badge">{promo.badge}</span>
                                        <h3>{promo.title}</h3>
                                        <p>{promo.description}</p>
                                        {promo.image && (
                                            <div className="promo-image">
                                                <img src={promo.image} alt={promo.title} />
                                            </div>
                                        )}
                                        <a href="https://wa.me/5520626862" target="_blank" rel="noreferrer" className="promo-link">
                                            Activar por WhatsApp
                                            <i className="bi bi-arrow-up-right"></i>
                                        </a>
                                    </article>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default QrLanding;
