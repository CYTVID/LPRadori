import React from 'react';
import './Metrics.css';

const metrics = [
    {
        value: '98%',
        label: 'Clientes que regresan',
        description: 'Relaciones de largo plazo gracias a diagnósticos claros y entregas impecables.',
    },
    {
        value: 'Servicio de calidad',
        label: 'Capacitación constante',
        description: 'Sabemos que tu automóvil merece el mejor servicio; por eso nos capacitamos constantemente para brindarte soporte automotriz de primera calidad.',
    },
    {
        value: 'Transparencia total',
        label: 'Evidencia y avances en cada paso',
        description: 'Te mostramos qué se hizo, por qué y qué sigue. Sin suposiciones: diagnóstico y servicio con información clara.',
    },
    {
        value: '4.9/5',
        label: 'Calificación en Google',
        description: 'La voz de nuestra comunidad avala el compromiso y transparencia de nuestro equipo.',
    },
];

const Metrics = () => {
    return (
        <section className="py-5 metrics-section">
            <div className="container">
                <div className="metrics-wrapper">
                    <div className="metrics-intro">
                        <span className="section-eyebrow">Resultados reales</span>
                        <h2 className="section-title text-white">Un taller que mide su desempeño</h2>
                        <p>
                            Cada auto es un proyecto con métricas claras. Documentamos procesos y te mantenemos informado para que tomes decisiones
                            con datos, no con suposiciones.
                        </p>
                    </div>
                    <div className="metrics-grid">
                        {metrics.map((metric) => (
                            <div key={metric.label} className="metric-item">
                                <span className="metric-number">{metric.value}</span>
                                <h6>{metric.label}</h6>
                                <p>{metric.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Metrics;
