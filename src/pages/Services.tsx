import { motion } from 'motion/react';
import { Speaker, Monitor, Zap, Layers, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Sound Engineering',
      icon: <Speaker className="w-8 h-8" />,
      desc: 'Our audio solutions are designed for impact. We use industry-leading line arrays and digital mixers to ensure every note is heard with precision.',
      specs: ['Line Array Systems', 'Digital Mixing Consoles', 'Wireless Microphone Kits', 'Acoustic Treatment'],
      image: 'https://picsum.photos/seed/audio/800/600'
    },
    {
      title: 'LED Screen Solutions',
      icon: <Monitor className="w-8 h-8" />,
      desc: 'Transform your stage with vibrant, high-definition LED screens. We offer indoor and outdoor solutions with pixel pitches ranging from P2 to P5.',
      specs: ['Indoor P2.5/P3.9 Screens', 'Outdoor P4.8/P5.9 Screens', 'Live Video Switching', 'Custom Content Playback'],
      image: 'https://picsum.photos/seed/led/800/600'
    },
    {
      title: 'Professional Lighting',
      icon: <Zap className="w-8 h-8" />,
      desc: 'Lighting is the soul of an event. Our designers create immersive atmospheres using moving heads, wash lights, and special effects.',
      specs: ['Moving Head Beams & Spots', 'LED Wash & Par Cans', 'DMX Control Systems', 'Atmospheric Effects (Fog/Haze)'],
      image: 'https://picsum.photos/seed/lighting/800/600'
    },
    {
      title: 'Stage & Trussing',
      icon: <Layers className="w-8 h-8" />,
      desc: 'Safety meets versatility. We provide robust staging and trussing structures that are professionally rigged to support your entire production.',
      specs: ['Modular Stage Platforms', 'Heavy-Duty Aluminum Trussing', 'Roof Systems', 'Custom Backdrop Frames'],
      image: 'https://picsum.photos/seed/stage/800/600'
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24 text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-display mb-8">Our Services</h1>
          <p className="text-white/50 text-xl leading-relaxed">
            We offer comprehensive technical production services tailored to the unique needs of each event, ensuring flawless execution from setup to strike.
          </p>
        </motion.div>

        <div className="space-y-32">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row gap-16 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="flex-1">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
                  {service.icon}
                </div>
                <h2 className="text-4xl font-display mb-6">{service.title}</h2>
                <p className="text-white/60 text-lg mb-8 leading-relaxed">
                  {service.desc}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.specs.map((spec, j) => (
                    <li key={j} className="flex items-center gap-3 text-white/80">
                      <CheckCircle2 className="text-white/40 w-5 h-5" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 w-full">
                <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl border border-white/10">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
