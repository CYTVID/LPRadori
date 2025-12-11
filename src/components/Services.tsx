import React from 'react';
import './Services.css';

const services = [
    {
        title: 'Sistemas de enfriamiento',
        description: 'Radiadores impecables, flujo perfecto y temperatura ideal con procesos certificados.',
        bullets: ['Pruebas de presión y fugas', 'Reparación y fabricación de radiadores', 'Limpieza y flushing especializado'],
        image: '/illustrations/service-cooling.svg',
        alt: 'Radiador ilustrado con ventilador y flujo térmico',
    },
    {
        title: 'Mecánica preventiva & correctiva',
        description: 'Mantenimientos inteligentes que extienden la vida de tu motor y evitan fallas mayores.',
        bullets: ['Afinaciones completas', 'Suspensiones y dirección', 'Calibración de motor'],
        image: '/illustrations/service-mechanics.svg',
        alt: 'Ilustración de mecánico ajustando componentes',
    },
    {
        title: 'Frenos ABS y estabilidad',
        description: 'Domina cada frenada con calibraciones milimétricas y sensores perfectamente alineados.',
        bullets: ['Rectificación de discos', 'Sangrado profesional', 'Programación ABS'],
        image: '/illustrations/service-brakes.svg',
        alt: 'Disco de freno ABS con sensor ilustrado',
    },
    {
        title: 'Diagnóstico eléctrico',
        description: 'Detectamos micro fallas y evitamos descargas con herramientas de medición avanzadas.',
        bullets: ['Venta e instalación de baterías', 'Diagnóstico de alternadores', 'Reparación de arneses'],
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
                    <span className="section-eyebrow">Expertos multidisciplina</span>
                    <h2 className="section-title">Un taller que resuelve de principio a fin</h2>
                    <p className="section-description">Integramos diagnóstico, ejecución y seguimiento para que tu auto vuelva a darte confianza. Cada servicio incluye un reporte digital y consejos personalizados.</p>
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
