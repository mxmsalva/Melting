import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCategories from './components/ProductCategories';
import ProductListing from './components/ProductListing';
import ProductDetail from './components/ProductDetail';
import AboutUs from './components/AboutUs';
import ValueProposition from './components/ValueProposition';
import DetailedValues from './components/DetailedValues';
import Proof from './components/Proof';
import ContactForm from './components/ContactForm';
import PersonalizationForm from './components/PersonalizationForm';
import Footer from './components/Footer';

export default function App() {
  const [view, setView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setView('detail');
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="font-sans selection:bg-chocolate selection:text-beige">
      <Navbar setView={setView} />
      <main>
        {view === 'home' && (
          <>
            <Hero />
            <ProductCategories setView={setView} />
            <ValueProposition />
            <DetailedValues />
            <Proof />
            <ContactForm />
          </>
        )}
        {view === 'listing' && (
          <ProductListing onProductClick={handleProductClick} />
        )}
        {view === 'personalize' && (
          <PersonalizationForm />
        )}
        {view === 'detail' && selectedProduct && (
          <ProductDetail product={selectedProduct} onBack={() => setView('listing')} />
        )}
        {view === 'about' && (
          <AboutUs />
        )}
      </main>
      <Footer setView={setView} />
    </div>
  );
}