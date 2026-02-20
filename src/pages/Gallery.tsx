import { motion } from 'motion/react';
import { useState } from 'react';

export default function Gallery() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Corporate', 'Entertainment', 'Private'];
  
  const items = [
    { category: 'Entertainment', title: 'Concert in Kampala', img: 'https://picsum.photos/seed/concert1/800/600' },
    { category: 'Corporate', title: 'Tech Launch 2024', img: 'https://picsum.photos/seed/corp1/800/600' },
    { category: 'Private', title: 'Luxury Wedding', img: 'https://picsum.photos/seed/wedding1/800/600' },
    { category: 'Entertainment', title: 'Music Festival', img: 'https://picsum.photos/seed/fest1/800/600' },
    { category: 'Corporate', title: 'Gala Dinner', img: 'https://picsum.photos/seed/gala1/800/600' },
    { category: 'Private', title: 'Anniversary Party', img: 'https://picsum.photos/seed/party1/800/600' },
  ];

  const filteredItems = filter === 'All' ? items : items.filter(item => item.category === filter);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h1 className="text-5xl font-display mb-8">Portfolio</h1>
          <div className="flex flex-wrap gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold tracking-widest transition-all ${filter === cat ? 'bg-white text-dark' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, i) => (
            <motion.div
              layout
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                <span className="text-xs font-bold tracking-widest text-white/60 mb-2 uppercase">{item.category}</span>
                <h3 className="text-xl font-display text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
