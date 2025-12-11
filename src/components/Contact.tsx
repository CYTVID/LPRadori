import React from 'react';
import './Contact.css';


const contactDetails = [
    {
        icon: 'bi-geo-alt',
        label: 'Visítanos',
        value: 'Batalla de Calpulalpan 2185, Leyes de Reforma 3ra Secc, Iztapalapa, 09310 Ciudad de México, CDMX',
    },
    {
        icon: 'bi-telephone',
        label: 'Llámanos',
        value: '55 5600 4245',
        href: 'tel:5556004245',
    },
    {
        icon: 'bi-envelope',
        label: 'Escríbenos',
        value: 'atencionyservicio1@radori.mx',
        href: 'mailto:atencionyservicio1@radori.mx',
    },
    {
        icon: 'bi-clock-history',
        label: 'Horario',
        value: (
      <>
        Lunes a Viernes · 08:00 a 18:00
        <br />
        Sábado · 08:00 a 14:00
      </>
    ),
    },
];

const Contact = () => {
    return (
        <section id="contacto" className="py-5 contact-section">
            <div className="container">
                <div className="text-center mb-5">
                    <span className="section-eyebrow">Contacto directo</span>
                    <h2 className="section-title">Estamos listos para ayudarte hoy mismo</h2>
                    <p className="section-description">
                        Agenda tu diagnóstico, cotiza refacciones o solicita asistencia de urgencia. Respondemos rápido y con opciones claras.
                    </p>
                </div>
                <div className="row g-4 align-items-stretch">
                    <div className="col-lg-5">
                        <div className="contact-panel card-quiet h-100">
                            <h4>Canales de atención</h4>
                            <p>Elige el canal que prefieras y recibe una respuesta en menos de 30 minutos durante horario laboral.</p>
                            <ul className="contact-list">
                                {contactDetails.map((item) => (
                                    <li key={item.label}>
                                        <span className="icon-circle">
                                            <i className={`bi ${item.icon}`}></i>
                                        </span>
                                        <div>
                                            <span className="contact-label">{item.label}</span>
                                            {item.href ? (
                                                <a href={item.href}>{item.value}</a>
                                            ) : (
                                                <p>{item.value}</p>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <div className="contact-highlight">
                                <i className="bi bi-lightning-charge-fill"></i>
                                <div>
                                    <span className="contact-label">Tiempo de respuesta promedio</span>
                                    <p>15 minutos vía WhatsApp · 30 minutos por correo electrónico.</p>
                                </div>
                            </div>
                            <a href="https://wa.me/525556004245" className="contact-whatsapp" target="_blank" rel="noreferrer">
                                <i className="bi bi-whatsapp"></i>
                                <div>
                                    <span className="contact-label">WhatsApp inmediato</span>
                                    <span className="whatsapp-number">55 5600 4245</span>
                                </div>
                            </a>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="contact-form card h-100">
                            <div className="card-body">
                                <h4>Agenda tu diagnóstico</h4>
                                <p>Cuéntanos qué sucede con tu vehículo y recibirás una llamada de confirmación con opciones de servicio.</p>
                                <form>
                                    <div className="form-floating mb-3">
                                        <input type="text" className="form-control" id="name" placeholder="Nombre completo" required />
                                        <label htmlFor="name">Nombre completo</label>
                                    </div>
                                    <div className="form-floating mb-3">
                                        <input type="email" className="form-control" id="email" placeholder="Correo electrónico" required />
                                        <label htmlFor="email">Correo electrónico</label>
                                    </div>
                                    <div className="form-floating mb-3">
                                        <input type="tel" className="form-control" id="phone" placeholder="Teléfono" required />
                                        <label htmlFor="phone">Teléfono</label>
                                    </div>
                                    <div className="form-floating mb-3">
                                        <textarea className="form-control" id="message" placeholder="Describe la falla" style={{ height: '150px' }} required></textarea>
                                        <label htmlFor="message">Describe la falla o servicio que necesitas</label>
                                    </div>
                                    <button type="submit" className="btn btn-primary w-100">Solicitar llamada de seguimiento</button>
                                    <p className="form-note">
                                        Al enviar este formulario autorizas que nos comuniquemos contigo para completar tu diagnóstico y cotización.
                                    </p>
                                   <video
                                        src='/mercado.mp4'
                                        controls
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        style={{ width: '100%', borderRadius: '0.5rem' }}
                                        />
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="contact-map mt-5">
                    <div className="map-responsive">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3763.720121881315!2d-99.06501732478698!3d19.381267681887277!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1fda92a308893%3A0x52d0f3521a31edee!2sRadori%3B%20Radiadores%2C%20Aire%20Acondicionado%20%26%20Acumuladores!5e0!3m2!1ses-419!2smx!4v1765216376875!5m2!1ses-419!2smx"
                            width="100%"
                            height="420"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Ubicación de RADORI"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
