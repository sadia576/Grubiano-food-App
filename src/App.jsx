import React from 'react';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import PromoStrip  from './components/PromoStrip';
import MenuSection from './components/MenuSection';
import CartSidebar from './components/CartSidebar';
import Footer      from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {/* Sticky Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <Hero />

        {/* Promo Strip */}
        <PromoStrip />

        {/* Menu Section with 8 Dish Cards */}
        <MenuSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart Sidebar — renders as a portal-like overlay */}
      <CartSidebar />
    </div>
  );
}
