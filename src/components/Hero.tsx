import React from 'react';
import './Hero.css';

const heroHighlights = [
    { icon: 'bi-award', label: 'Garantía en cada servicio' },
    { icon: 'bi-lightning-charge', label: 'Diagnóstico digital especializado' },
    { icon: 'bi-people', label: 'Equipo certificado y especializado' },
];

const heroMetrics = [
    { value: '20+', label: 'Años solucionando fallas' },
    { value: '4.9/5', label: 'Calificación de nuestros clientes' },
    { value: '1,800+', label: 'Autos reparados el último año' },
];

const Hero = () => {
    return (
        <section id="inicio" className="hero">
            <div className="floating-shape hero-shape-1"></div>
            <div className="floating-shape secondary hero-shape-2"></div>
            <div className="container position-relative">
                <div className="row align-items-center g-5">
                    <div className="col-lg-6">
                        <span className="section-eyebrow hero-eyebrow">Servicio integral automotriz premium</span>
                        <h1 className="hero-title display-4">Especialistas en sistemas de enfriamiento y HVAC</h1>
                        <p className="hero-lead">Expertos en el funcionamiento y cuidado de tu auto.</p>
                      <div className="hero-cta d-flex flex-column gap-3 gap-md-4">

                            {/* Fila de botones superiores */}
                            <div className="d-flex flex-wrap align-items-center gap-3 gap-md-4">
                                <a href="#contacto" className="btn btn-primary flex-fill text-center">
                                    Programa la visita de tu auto
                                </a>

                                <a href="#servicios" className="btn btn-outline-secondary flex-fill text-center">
                                    Explorar servicios
                                </a>

                              
                            </div>

                            {/* Botón de WhatsApp ocupando el ancho de todo el bloque */}
                            <a
                                href="https://wa.me/525520626862?text=Hola%2C%20quiero%20cotizar%20una%20pieza%20y%2Fo%20servicio%20para%20mi%20auto"
                                className="btn btn-success w-100 d-flex align-items-center justify-content-center gap-2"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <i className="bi bi-whatsapp"></i>
                                Cotizar Repuestos y/o Servicios
                            </a>
                        </div>
                        <div className="hero-highlights">
                            {heroHighlights.map((item, index) => (
                                <div key={index} className="hero-highlight">
                                    <span className="icon-circle">
                                        <i className={`bi ${item.icon}`}></i>
                                    </span>
                                    <span>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="col-lg-6 d-none d-lg-block">
                        <div className="hero-panel">
                            <div className="hero-panel-header">
                                <span className="badge-soft">
                                    <i className="bi bi-check2-circle me-2"></i>
                                    Centro certificado
                                </span>
                                <h3>Plan de servicio inteligente</h3>
                                <p>Optimizamos cada etapa del proceso para entregar tu auto impecable y a tiempo.</p>
                            </div>
                            <ul className="hero-timeline list-unstyled mb-0">
                                <li>
                                    <div className="timeline-index">01</div>
                                    <div>
                                        <h5>Evaluación digital completa</h5>
                                        <p>Escaneo electrónico, prueba de fugas y diagnóstico físico por especialistas.</p>
                                    </div>
                                </li>
                                <li>
                                    <div className="timeline-index">02</div>
                                    <div>
                                        <h5>Reparación con refacciones premium</h5>
                                        <p>Instalamos piezas certificadas con procesos auditados y garantía extendida.</p>
                                    </div>
                                </li>
                                <li>
                                    <div className="timeline-index">03</div>
                                    <div>
                                        <h5>Entrega con bitácora digital</h5>
                                        <p>Recibe fotografías, resultados de pruebas y recomendaciones para el siguiente servicio.</p>
                                    </div>
                                </li>
                            </ul>
                            <div className="row g-3 pt-4 hero-metrics">
                                {heroMetrics.map((metric, index) => (
                                    <div className="col-6" key={metric.label}>
                                        <div className={`metric-card ${index === 0 ? 'highlight' : ''}`}>
                                            <span className="metric-value">{metric.value}</span>
                                            <span className="metric-label">{metric.label}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
