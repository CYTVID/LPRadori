import React from 'react';
import './Testimonials.css';

const testimonials = [
    {
        quote: 'Los radiadores quedaban como nuevos y siempre me entregan antes del tiempo prometido. Confío en ellos para mi flotilla.',
        author: 'Ana Cecilia González',
        service: 'Radiadores y mantenimiento preventivo',
        rating: 5,
    },
    {
        quote: 'Excelente atención, me explicaron con detalle el problema y me entregaron evidencias. La dirección hidráulica quedó perfecta.',
        author: 'Herve Torres Palomo',
        service: 'Dirección hidráulica y suspensión',
        rating: 5,
    },
    {
        quote: 'Honestos, profesionales y con resultados. El diagnóstico fue rápido y me acompañaron durante todo el proceso por WhatsApp.',
        author: 'José Luis Madea',
        service: 'Diagnóstico eléctrico premium',
        rating: 5,
    },
];

const Testimonials = () => {
    return (
        <section id="testimonios" className="py-5 testimonials-section">
            <div className="container">
                <div className="text-center mb-5">
                    <span className="section-eyebrow">Confianza comprobada</span>
                    <h2 className="section-title">Historias de clientes que vuelven a manejar tranquilos</h2>
                    <p className="section-description">
                        Más de 4,000 propietarios confían en nosotros para resolver fallas complejas con procesos transparentes y garantías reales.
                    </p>
                </div>
                <div className="row g-4">
                    {testimonials.map((testimonial) => (
                        <div className="col-md-4" key={testimonial.author}>
                            <article className="testimonial-card h-100">
                                <div className="quote-icon">
                                    <i className="bi bi-chat-quote-fill"></i>
                                </div>
                                <p className="testimonial-quote">"{testimonial.quote}"</p>
                                <div className="testimonial-rating">
                                    {Array.from({ length: testimonial.rating }).map((_, index) => (
                                        <i key={index} className="bi bi-star-fill"></i>
                                    ))}
                                </div>
                                <div className="testimonial-author">
                                    <h6>{testimonial.author}</h6>
                                    <span>{testimonial.service}</span>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
                <div className="testimonial-footer">
                    <div>
                        <span className="label">Google reviews</span>
                        <span className="value">4.9 de 5</span>
                    </div>
                    <div>
                        <span className="label">Casos de éxito 2024</span>
                        <span className="value">+1,800 vehículos</span>
                    </div>
                        <a
                        href="#contacto"
                        className="btn btn-outline-secondary"
                        style={{ color: 'white', borderColor: 'white' }}
                        >
                        Quiero ser el próximo caso de éxito
                        </a>                </div>
                                    </div>
                                </section>
                            );
                        };

export default Testimonials;
