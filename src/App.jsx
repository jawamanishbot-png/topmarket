import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import CategoryGrid from './components/CategoryGrid';
import FeaturedProducts from './components/FeaturedProducts';
import PromoBanner from './components/PromoBanner';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroBanner />
        <CategoryGrid />
        <FeaturedProducts />
        <PromoBanner />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}