import React from 'react';
import './CTA.css';

const CTA = () => {
    return (
        <section className="py-5 cta-section">
            <div className="container">
                <div className="cta-card">
                    <div className="row g-4 align-items-center">
                        <div className="col-lg-7">
                            <span className="section-eyebrow">Listo para rodar</span>
                            <h2 className="cta-title">Agenda tu diagnóstico y vuelve a disfrutar tu auto</h2>
                            <p className="cta-text">
                                Nuestro equipo está listo para recibirte hoy mismo. Coordinamos logística, te mantenemos informado y entregamos tu
                                vehículo con garantía escrita.
                            </p>
                            <ul className="cta-points">
                                <li>
                                    <i className="bi bi-lightning-charge-fill"></i>
                                    <span>Diagnóstico sin costo si autorizas la reparación.</span>
                                </li>
                                <li>
                                    <i className="bi bi-shield-lock"></i>
                                    <span>Resguardamos tu auto en instalaciones monitoreadas 24/7.</span>
                                </li>
                                <li>
                                    <i className="bi bi-whatsapp"></i>
                                    <span>Seguimiento directo por WhatsApp con avances y evidencias.</span>
                                </li>
                            </ul>
                            <div className="cta-actions">
                                <a href="#contacto" className="btn btn-primary">Programa la visita de tu auto</a>
                                <a href="tel:5556004245" className="btn btn-outline-secondary">Llamar al taller</a>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="cta-visual mb-4">
                                <img src="/illustrations/cta-contact.svg" alt="Proceso de atención y entrega con garantía RADORI" />
                            </div>
                            <div className="cta-panel">
                              <h4 style={{ color: 'white' }}>Reserva en tres pasos</h4>
                                <ol className="cta-steps">
                                    <li>
                                        <span className="step-title">Cuéntanos la falla</span>
                                        <span className="step-text">Diagnóstico preliminar en menos de 10 minutos.</span>
                                    </li>
                                    <li>
                                        <span className="step-title">Elegimos horario y plan</span>
                                        <span className="step-text">Adaptamos la solución a tu agenda y presupuesto.</span>
                                    </li>
                                    <li>
                                        <span className="step-title">Recibe seguimiento proactivo</span>
                                        <span className="step-text">Actualizaciones con fotos, videos y recomendaciones finales.</span>
                                    </li>
                                </ol>
                                <a href="https://wa.me/525556004245" className="cta-whatsapp" target="_blank" rel="noreferrer">
                                    <i className="bi bi-whatsapp"></i>
                                    <div>
                                        <span className="label">WhatsApp directo</span>
                                        <span className="value">55 5600 4245</span>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
