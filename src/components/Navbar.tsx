import React, { useState, useEffect } from 'react';
import Collapse from 'bootstrap/js/dist/collapse';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const collapseElement = document.getElementById('navbarNav');
        const navLinks = collapseElement?.querySelectorAll<HTMLAnchorElement>('.nav-link');

        if (!collapseElement || !navLinks?.length) {
            return;
        }

        const collapseInstance = Collapse.getOrCreateInstance(collapseElement, { toggle: false });

        const handleLinkClick = () => collapseInstance.hide();

        navLinks.forEach((link) => link.addEventListener('click', handleLinkClick));

        return () => {
            navLinks.forEach((link) => link.removeEventListener('click', handleLinkClick));
        };
    }, []);

    return (
        <nav className={`navbar navbar-expand-lg fixed-top ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <a className="navbar-brand d-flex align-items-center" href="#inicio">
                    <img src="/logo2.png" alt="RADORI" className="brand-logo me-3" />
                    <span className="brand-copy">
                        <span className="brand-title">RADORI</span>
                        <span className="brand-subtitle">
                            <span>Mantenimiento automotriz</span>
                            <span>preventivo &amp; correctivo</span>
                        </span>
                    </span>
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                    <ul className="navbar-nav align-items-lg-center gap-lg-2">
                        <li className="nav-item">
                            <a className="nav-link" href="#servicios">Servicios</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#nosotros">Nosotros</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#porque-elegirnos">Diferencia RADORI</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#testimonios">Clientes</a>
                        </li>
                    </ul>
                   <div className="navbar-cta d-flex flex-column flex-lg-row align-items-lg-center gap-3 ms-lg-4">

                        {/* Bloque de teléfonos */}
                        <div className="d-flex flex-column">
                            <a className="cta-link" href="tel:5556004245">
                                <i className="bi bi-telephone-outbound me-2"></i>
                                55 5600 4245
                            </a>
                            <a className="cta-link" href="tel:5520626862">
                                <i className="bi bi-telephone-outbound me-2"></i>
                                55 2062 6862
                            </a>
                        </div>

                        {/* Botón a la derecha */}
                        <a className="btn btn-primary" href="#contacto">
                            Agendar servicio
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
