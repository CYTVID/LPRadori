import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top row g-4">
                    <div className="col-lg-4">
                        <div className="footer-brand">
                            <img src="/logo2.png" alt="RADORI" className="footer-brand-logo" />
                            <div>
                                <h5>RADORI</h5>
                                <p>Soluciones premium en sistemas de enfriamiento, mecánica avanzada y diagnóstico automotriz.</p>
                            </div>
                        </div>
                        <div className="footer-social">
                            <a href="https://www.facebook.com" className="social-icon" aria-label="Facebook">
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="https://www.instagram.com" className="social-icon" aria-label="Instagram">
                                <i className="bi bi-instagram"></i>
                            </a>
                            <a href="https://wa.me/525556004245" className="social-icon" aria-label="WhatsApp">
                                <i className="bi bi-whatsapp"></i>
                            </a>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <h6>Explora</h6>
                        <ul className="footer-links">
                            <li><a href="#servicios">Servicios</a></li>
                            <li><a href="#porque-elegirnos">Diferencia RADORI</a></li>
                            <li><a href="#testimonios">Testimonios</a></li>
                            <li><a href="#contacto">Contacto</a></li>
                        </ul>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <h6>Contacto</h6>
                        <ul className="footer-links contact">
                            <li>
                                <i className="bi bi-geo-alt"></i>
                                <span>Batalla de Calpulalpan 2185, Leyes de Reforma 3ra Secc, Iztapalapa, CDMX</span>
                            </li>
                            <li>
                                <i className="bi bi-telephone"></i>
                                <a href="tel:5556004245">55 5600 4245</a>
                            </li>
                            <li>
                                <i className="bi bi-envelope"></i>
                                <a href="mailto:atencionyservicio1@radori.mx">atencionyservicio1@radori.mx</a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>&copy; {new Date().getFullYear()} RADORI. Todos los derechos reservados.</span>
                    <span>Hecho con precisión y honestidad en CDMX.</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
