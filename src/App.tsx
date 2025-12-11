import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Metrics from './components/Metrics';
import Process from './components/Process';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QrLanding from './components/QrLanding';
import QrAdmin from './components/QrAdmin';
import './styles.css';
import './components/Navbar.css';
import './components/Hero.css';
import './components/About.css';
import './components/Services.css';
import './components/WhyChooseUs.css';
import './components/Testimonials.css';
import './components/Metrics.css';
import './components/Process.css';
import './components/CTA.css';
import './components/Contact.css';
import './components/Footer.css';
import './components/QrLanding.css';
import './components/QrAdmin.css';

function App() {
  const searchParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const viewParam = searchParams?.get('view')?.toLowerCase();
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const hash = typeof window !== 'undefined' ? window.location.hash.toLowerCase() : '';

  const isQrLanding =
    viewParam === 'qr' ||
    (searchParams?.has('qr') && searchParams.get('qr')?.toLowerCase() === 'true') ||
    pathname.endsWith('/qr') ||
    hash.includes('qr');

  const isQrAdmin =
    viewParam === 'qr-admin' ||
    pathname.endsWith('/qr-admin') ||
    hash.includes('qr-admin');

  if (isQrAdmin) {
    return <QrAdmin />;
  }

  if (isQrLanding) {
    return <QrLanding />;
  }

  return (
    <div>
      <Navbar />
      <Hero />
      <Metrics />
      <Services />
      <About />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
