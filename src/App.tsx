import { useState } from 'react';
import { AdvisoryServices } from './components/AdvisoryServices';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MarketDossierModal } from './components/MarketDossierModal';
import { Navbar } from './components/Navbar';
import { PrimeMarkets } from './components/PrimeMarkets';
import { WhyInvestAndConsult } from './components/WhyInvestAndConsult';
import { ADVISORY_SERVICES, PrimeMarket } from './data/advisoryData';

export default function App() {
  const [activeMarketModal, setActiveMarketModal] = useState<PrimeMarket | null>(null);
  const [selectedMarket, setSelectedMarket] = useState<string>(
    'Bahadurgarh (Sector 37, HL City)'
  );
  const [selectedService, setSelectedService] = useState<string>(
    ADVISORY_SERVICES[0].title
  );

  const scrollToConsultation = () => {
    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleConsultForMarket = (city: string) => {
    setSelectedMarket(city);
    setActiveMarketModal(null);
    scrollToConsultation();
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToConsultation();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#0E2921]">
      <Navbar onBookConsultation={scrollToConsultation} />

      <main>
        <Hero />
        <PrimeMarkets onSelectMarket={(market) => setActiveMarketModal(market)} />
        <AdvisoryServices
          selectedService={selectedService}
          onSelectService={handleSelectService}
        />
        <WhyInvestAndConsult
          selectedMarket={selectedMarket}
          selectedService={selectedService}
          onMarketChange={setSelectedMarket}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer />

      <MarketDossierModal
        market={activeMarketModal}
        onClose={() => setActiveMarketModal(null)}
        onConsultForMarket={handleConsultForMarket}
      />
    </div>
  );
}
