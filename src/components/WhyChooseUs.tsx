import React from 'react';
import './WhyChooseUs.css';

const differentiators = [
    {
        icon: 'bi-award',
        title: 'Experiencia certificada',
        description: 'Equipo con acreditaciones nacionales e internacionales en sistemas de enfriamiento automotriz.',
        stat: '20+',
        statLabel: 'Años activos',
    },
    {
        icon: 'bi-shield-check',
        title: 'Garantía total',
        description: 'Refacciones originales, bitácora digital y garantía por escrito en cada servicio realizado.',
        stat: '12 meses',
        statLabel: 'Cobertura',
    },
    {
        icon: 'bi-speedometer2',
        title: 'Velocidad con precisión',
        description: 'Procesos lean que aseguran entregas puntuales sin sacrificar calidad ni seguridad.',
        stat: '98%',
        statLabel: 'Entregas a tiempo',
    },
    {
        icon: 'bi-headset',
        title: 'Acompañamiento experto',
        description: 'Comunicación transparente y asesoría post-servicio para mantener tu auto en óptimas condiciones.',
        stat: '24/7',
        statLabel: 'Soporte',
    },
];

const pillars = [
    'Diagnóstico digital con escáner multimarca.',
    'Control de calidad con doble verificación.',
    'Entrega con reporte técnico y recomendaciones.',
];

const WhyChooseUs = () => {
    return (
        <section id="porque-elegirnos" className="py-5 why-section">
            <div className="container">
                <div className="row g-5 align-items-start">
                    <div className="col-lg-5">
                        <div className="why-intro card-quiet">
                            <span className="badge-soft">La diferencia RADORI</span>
                            <h3>Un proceso diseñado para darte tranquilidad</h3>
                            <p>
                                Elevamos cada proyecto con ingeniería, gestión y comunicación constante. Tu auto pasa por manos expertas con métricas
                                únicas en el mercado.
                            </p>
                            <ul className="why-points">
                                {pillars.map((pillar) => (
                                    <li key={pillar}>
                                        <i className="bi bi-check2"></i>
                                        <span>{pillar}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="why-stats">
                                <div>
                                    <span className="stat-value">92%</span>
                                    <span className="stat-label">Clientes llegan por recomendación</span>
                                </div>
                                <div>
                                    <span className="stat-value">1 año</span>
                                    <span className="stat-label">Garantía promedio por servicio</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="row g-4">
                            {differentiators.map((item) => (
                                <div className="col-md-6" key={item.title}>
                                    <div className="reason-card h-100">
                                        <div className="reason-header">
                                            <span className="icon-circle">
                                                <i className={`bi ${item.icon}`}></i>
                                            </span>
                                            <div className="reason-stat">
                                                <span className="stat-value">{item.stat}</span>
                                                <span className="stat-label">{item.statLabel}</span>
                                            </div>
                                        </div>
                                        <h5>{item.title}</h5>
                                        <p>{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
