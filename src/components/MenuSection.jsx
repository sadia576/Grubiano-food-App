import React, { useState } from 'react';
import DishCard from './DishCard';
import { DISHES, FILTER_TABS } from '../data/data';

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered =
    activeTab === 'All' ? DISHES : DISHES.filter(d => d.category === activeTab);

  return (
    <section id="menu" className="max-w-7xl mx-auto px-4 sm:px-6 py-14">

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-chezdark mb-1">
            Popular Dishes
          </h2>
          <p className="text-chezgray text-sm font-dm">
            Crafted with love, served with passion
          </p>
          <div className="w-12 h-[3px] bg-red-brand rounded-full mt-3" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold font-dm 
                          border-[1.5px] transition-all duration-200 
                          ${activeTab === tab
                            ? 'bg-red-brand text-white border-red-brand'
                            : 'bg-transparent text-red-brand border-red-brand hover:bg-red-brand/10'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map(dish => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-chezgray">
          <div className="text-5xl mb-3">🍽️</div>
          <p className="font-dm font-medium">No dishes found in this category.</p>
        </div>
      )}
    </section>
  );
}
