import React from 'react';
import './Process.css';

const steps = [
    {
        title: 'Diagnóstico integral',
        description: 'Escaneo electrónico, detección de fugas y evaluación física por especialista senior.',
        deliverable: 'Entregamos reporte digital con prioridad de reparaciones.',
        icon: 'bi-search',
    },
    {
        title: 'Plan de reparación',
        description: 'Seleccionamos refacciones originales o grado premium y calendarizamos actividades.',
        deliverable: 'Autorización transparente con tiempos y costos detallados.',
        icon: 'bi-list-check',
    },
    {
        title: 'Ejecución certificada',
        description: 'Cada técnico opera bajo bitácoras y estándares OEM. Supervisión permanente.',
        deliverable: 'Fotografías del proceso y pruebas de validación.',
        icon: 'bi-gear-fill',
    },
    {
        title: 'Entrega y seguimiento',
        description: 'Prueba de ruta, validación de parámetros y entrega con asesoría personalizada.',
        deliverable: 'Garantía escrita y recordatorio para mantenimiento preventivo.',
        icon: 'bi-clipboard-check',
    },
];

const Process = () => {
    return (
        <section className="py-5 process-section">
            <div className="container">
                <div className="text-center mb-5">
                    <span className="section-eyebrow">Metodología radori</span>
                    <h2 className="section-title">Un proceso diseñado para resolver a la primera</h2>
                    <p className="section-description">
                        Tu auto no es un experimento. Cada paso tiene responsable, mediciones y evidencia para que siempre sepas qué estamos
                        haciendo y por qué.
                    </p>
                </div>
                <div className="row g-4 align-items-stretch">
                    <div className="col-lg-5">
                        <div className="process-overview card-quiet h-100">
                            <h4>Te acompañamos antes, durante y después del taller</h4>
                            <p>Coordinamos logística de arrastre, mantenemos comunicación proactiva y resolvemos urgencias sin sacrificar calidad.</p>
                            <div className="process-badges">
                                <span className="badge-soft">
                                    <i className="bi bi-truck me-2"></i>
                                    Recolección y entrega
                                </span>
                                <span className="badge-soft">
                                    <i className="bi bi-chat-dots me-2"></i>
                                    Actualizaciones 100% transparentes
                                </span>
                                <span className="badge-soft">
                                    <i className="bi bi-calendar-check me-2"></i>
                                    Agenda flexible
                                </span>
                                <video
                                        src='/mercadotiktok.mp4' 
                                        controls  
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        style={{ width: '100%', borderRadius: '1rem' }}
                                        />
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7 d-flex flex-column h-100">
                        <div className="process-illustration mb-4">
                            <img src="/illustrations/process-flow.svg" alt="Diagrama del proceso RADORI" style={{ width: '100%' }} />
                        </div>
                        <div className="process-timeline flex-grow-1">
                            {steps.map((step, index) => (
                                <div className="process-step" key={step.title}>
                                    <div className="step-index">{`0${index + 1}`}</div>
                                    <div className="step-body">
                                        <br />
                                        <div className="step-header">
                                            <span className="icon-circle">
                                                <i className={`bi ${step.icon}`}></i>
                                            </span>
                                            <h5>{step.title}</h5>
                                        </div>
                                        <p>{step.description}</p>
                                        <div className="step-deliverable">
                                            
                                            <i className="bi bi-star-fill"></i>
                                            <span>{step.deliverable}</span>
                                        </div>                          
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
