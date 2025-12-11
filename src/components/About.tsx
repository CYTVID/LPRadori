import React from 'react';
import './About.css';

const highlights = [
    'Protocolos de calidad basados en OEM',
    'Reportes digitales con evidencia fotográfica',
    'Garantía escrita en cada servicio',
];

const About = () => {
    return (
        <section id="nosotros" className="py-5 about-section">
            <div className="container">
                <div className="row align-items-center g-5">
                    <div className="col-lg-6">
                        <div className="about-media">
                            <div className="floating-shape secondary about-shape"></div>
                            <div className="about-illustration">
                                <svg className="about-car" viewBox="0 0 520 320" role="img" aria-labelledby="aboutCarTitle">
                                    <title id="aboutCarTitle">Ilustración de automóvil RADORI</title>
                                    <defs>
                                        <linearGradient id="carGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="var(--accent-color)" />
                                            <stop offset="45%" stopColor="#2dd4bf" />
                                            <stop offset="100%" stopColor="var(--secondary-color)" />
                                        </linearGradient>
                                        <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="rgba(226, 232, 240, 0.85)" />
                                            <stop offset="100%" stopColor="rgba(148, 163, 184, 0.65)" />
                                        </linearGradient>
                                    </defs>
                                    <rect x="36" y="210" width="448" height="72" rx="24" fill="rgba(15, 23, 42, 0.22)" />
                                    <path
                                        d="M68 198c18-68 74-122 148-122h102c52 0 96 28 118 74l22 46 32 4c18 2 30 18 28 36l-6 44c-2 14-12 26-26 28l-28 4c-6 28-30 50-60 50-30 0-54-22-60-50H202c-4 28-30 50-60 50s-56-20-62-48l-58-10c-14-2-24-16-22-30l6-50c2-14 14-26 28-26h34z"
                                        fill="url(#carGradient)"
                                    />
                                    <path
                                        d="M182 108h118c10 0 20 6 26 14l40 56H146l14-34c10-22 32-36 56-36z"
                                        fill="url(#glassGradient)"
                                        opacity="0.9"
                                    />
                                    <path
                                        d="M112 214h296c10 0 18 6 20 14l10 30H80l-10-28c-4-12 6-16 16-16z"
                                        fill="rgba(15, 23, 42, 0.18)"
                                    />
                                    <g className="about-wheels">
                                        <circle cx="172" cy="268" r="44" fill="#0f172a" />
                                        <circle cx="172" cy="268" r="24" fill="#1e293b" />
                                        <circle cx="356" cy="268" r="44" fill="#0f172a" />
                                        <circle cx="356" cy="268" r="24" fill="#1e293b" />
                                    </g>
                                    <path
                                        d="M176 190h120c6 0 10-4 10-10s-4-10-10-10H176c-6 0-10 4-10 10s4 10 10 10z"
                                        fill="rgba(15, 23, 42, 0.25)"
                                    />
                                    <path
                                        d="M112 238h48v10h-48zm244 0h48v10h-48z"
                                        fill="rgba(15, 23, 42, 0.25)"
                                    />
                                </svg>
                                <div className="about-logo" role="img" aria-label="RADORI">
                                    <img src="/logo2.png" alt="RADORI" />
                                </div>
                            </div>
                            <div className="about-badge">
                                <span className="badge-title">+20 años</span>
                                <span className="badge-text">Diseñando soluciones para enfriamiento vehicular</span>
                            </div>
                            <div className="about-mini-card">
                                <i className="bi bi-thermometer-sun"></i>
                                <div>
                                    <h6>Laboratorio de pruebas</h6>
                                    <p>Control térmico y banco de presión propio para validar cada reparación.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <span className="section-eyebrow">Nosotros</span>
                        <h2 className="section-title">Innovación y experiencia que respaldan tu inversión</h2>
                        <p className="about-lead">
                            Somos un equipo de especialistas que combina procesos certificados, tecnología de diagnóstico y trato humano.
                            Diseñamos soluciones a medida para particulares, flotillas y agencias.
                        </p>
                        <p className="about-text">
                            Creemos en la transparencia absoluta, por eso entregamos bitácoras digitales, refacciones originales y recomendaciones
                            personalizadas para extender la vida de tu vehículo.
                        </p>
                        <ul className="about-checklist">
                            {highlights.map((item) => (
                                <li key={item}>
                                    <i className="bi bi-shield-check"></i>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="about-meta">
                            <div>
                                <span className="meta-label">Atención inmediata</span>
                                <h5>Resolvemos urgencias el mismo día</h5>
                            </div>
                            <div>
                                <span className="meta-label">Clientes felices</span>
                                <h5>+3,500 propietarios satisfechos</h5>
                            </div>
                        </div>
                        <div className="about-actions">
                            <a href="#contacto" className="btn btn-primary">Agenda una visita guiada</a>
                            <a href="#testimonios" className="btn btn-outline-secondary">Leer testimonios</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
