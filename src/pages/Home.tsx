import { motion } from 'motion/react';
import { ArrowRight, Play, Speaker, Monitor, Zap, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/concert/1920/1080?blur=2"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/20 via-dark/60 to-dark" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm uppercase tracking-[0.4em] text-white/60 mb-4 block">Uganda's Premier Event Partner</span>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-8">
              Powering <span className="italic text-white/80">Iconic</span> Moments
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              From crystal clear acoustics to radiant visual spectacles, we transform venues into immersive experiences.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/contact"
                className="bg-white text-dark px-10 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform"
              >
                BOOK YOUR EVENT <ArrowRight size={18} />
              </Link>
              <button className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Play size={16} fill="currentColor" />
                </div>
                WATCH SHOWREEL
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <div className="w-px h-12 bg-white" />
        </div>
      </section>

      {/* Services Slider Section */}
      <section className="py-24 bg-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <h2 className="text-3xl font-display tracking-tight">Our Solutions in Action</h2>
        </div>
        
        <div className="relative">
          <motion.div 
            className="flex gap-6 px-6 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ right: 0, left: -1200 }}
          >
            {[
              { title: 'Sound Engineering', img: 'https://picsum.photos/seed/audio-slider/800/500' },
              { title: 'LED Screen Solutions', img: 'https://picsum.photos/seed/led-slider/800/500' },
              { title: 'Professional Lighting', img: 'https://picsum.photos/seed/light-slider/800/500' },
              { title: 'Stage & Trussing', img: 'https://picsum.photos/seed/stage-slider/800/500' },
              { title: 'Live Streaming', img: 'https://picsum.photos/seed/stream-slider/800/500' },
              { title: 'Event Management', img: 'https://picsum.photos/seed/mgmt-slider/800/500' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                className="min-w-[350px] md:min-w-[500px] h-[300px] md:h-[400px] relative rounded-3xl overflow-hidden group"
              >
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-display font-bold">{item.title}</h3>
                  <Link to="/services" className="text-xs uppercase tracking-widest text-white/60 mt-2 hover:text-white transition-colors">Learn More</Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Drag Hint */}
          <div className="max-w-7xl mx-auto px-6 mt-8 flex items-center gap-4 text-white/20">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-[10px] uppercase tracking-[0.3em]">Drag to Explore</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
        </div>
      </section>

      {/* Core Services Preview */}
      <section className="py-24 px-6 bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-display mb-6">Our Expertise</h2>
              <p className="text-white/50 text-lg">We provide end-to-end technical solutions for concerts, corporate galas, and high-end private events.</p>
            </div>
            <Link to="/services" className="text-sm uppercase tracking-widest border-b border-white/20 pb-2 hover:border-white transition-colors">
              View All Services
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Speaker />, title: 'Sound Engineering', desc: 'Crystal clear acoustics with world-class line arrays.' },
              { icon: <Monitor />, title: 'LED Solutions', desc: 'High-definition P2/P3 screens for immersive visuals.' },
              { icon: <Zap />, title: 'Pro Lighting', desc: 'Atmospheric lighting that transforms any space.' },
              { icon: <Layers />, title: 'Stage & Trussing', desc: 'Secure, custom-built structures for any scale.' },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-display mb-4">{service.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-24 bg-white text-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-3xl overflow-hidden aspect-video shadow-2xl">
              <img
                src="https://picsum.photos/seed/event-setup/1200/800"
                alt="Latest Project"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-dark/20" />
            </div>
            <div>
              <span className="text-sm font-bold tracking-widest text-dark/40 mb-4 block uppercase">Latest Project</span>
              <h2 className="text-5xl font-display mb-8">Nyege Nyege Festival 2025</h2>
              <p className="text-dark/60 text-lg mb-10 leading-relaxed">
                We provided the full audio-visual stack for the main stage, featuring a 40-meter LED backdrop and a custom-tuned line array system that delivered punchy, clear sound across the entire venue.
              </p>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 font-bold border-b-2 border-dark pb-1 hover:gap-4 transition-all"
              >
                VIEW CASE STUDY <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
