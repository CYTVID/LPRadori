import React from 'react';
import './Services.css';

const services = [
    {
        title: 'Sistemas de enfriamiento',
        description: 'Servicio integral del sistema de enfriamiento. Te ayudamos a resolver cualquier problema con el refrigerante/anticongelante de tu auto.',
        bullets: ['Revisión de mangueras, tapones y fugas', 'Venta, reparación y fabricación de radiadores', 'Diagnóstico y reemplazo de termostato', 'Cambio de anticongelante/refrigerante'],
        image: '/illustrations/service-cooling.svg',
        alt: 'Radiador ilustrado con ventilador y flujo térmico',
    },
    {
        title: 'Mecánica preventiva & correctiva',
        description: 'Mantenimientos inteligentes que extienden la vida de tu motor y evitan fallas mayores.',
        bullets: ['Afinaciones completas', 'Mantenimiento preventivo para verificaciones', 'Calibración de motor'],
        image: '/illustrations/service-mechanics.svg',
        alt: 'Ilustración de mecánico ajustando componentes',
    },
    {
        title: 'Frenos ABS y estabilidad',
        description: 'Domina cada frenada con calibraciones milimétricas y sensores perfectamente alineados.',
        bullets: ['Rectificación de discos', 'Cambio o servicio de pastillas de frenos', 'Programación ABS'],
        image: '/illustrations/service-brakes.svg',
        alt: 'Disco de freno ABS con sensor ilustrado',
    },
    {
        title: 'Acumuladores',
        description: 'Detectamos micro fallas y evitamos descargas con herramientas de medición avanzadas.',
        bullets: ['Venta e instalación de baterías', 'Diagnóstico de acumulador con prueba de carga y estado de salud', 'Reparación de arneses', 'Limpieza y ajuste de bornes y cables'],
        image: '/illustrations/service-electric.svg',
        alt: 'Módulo eléctrico y conectores en estilo flat',
    },
    {
        title: 'Scanning & diagnóstico avanzado',
        description: 'Obten claridad total de códigos y parámetros con inteligencia técnica a tu alcance.',
        bullets: ['Escáner multimarca live data', 'Reporte digitalizado', 'Pruebas dinámicas y de ruta'],
        image: '/illustrations/service-diagnostic.svg',
        alt: 'Tablet de escaneo automotriz con gráficos',
    },
];

const Services = () => {
    return (
        <section id="servicios" className="py-5 services-section">
            <div className="container">
                <div className="text-center mb-5">
                    <span className="section-eyebrow">La mejor solución para tu automóvil</span>
                    <h2 className="section-title">Un taller que resuelve de principio a fin</h2>
                    <p className="section-description">Integramos diagnóstico, ejecución y seguimiento para que tu auto vuelva a darte confianza. <br />En Radori nos preocupamos por el funcionamiento adecuado de tu automóvil.</p>
                </div>
                <div className="row g-4">
                    {services.map((service) => (
                        <div className="col-md-6 col-xl-4" key={service.title}>
                            <div className="service-card h-100">
                                <div className="service-card-visual">
                                    <img src={service.image} alt={service.alt} />
                                </div>
                                <span className="badge-soft">Incluye diagnóstico</span>
                                <h4>{service.title}</h4>
                                <p>{service.description}</p>
                                <ul className="service-list">
                                    {service.bullets.map((item) => (
                                        <li key={item}>
                                            <i className="bi bi-check-circle-fill"></i>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <a href="#contacto" className="service-link">
                                    Solicitar este servicio
                                    <i className="bi bi-arrow-up-right"></i>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
