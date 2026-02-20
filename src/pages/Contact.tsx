import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h1 className="text-5xl md:text-7xl font-display mb-8">Let's Talk</h1>
            <p className="text-white/50 text-xl mb-12 leading-relaxed">
              Ready to elevate your next event? Get in touch with our team for a custom quote and technical consultation.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Phone className="text-white/60" />
                </div>
                <div>
                  <span className="text-xs font-bold tracking-widest text-white/40 block uppercase mb-1">Call Us</span>
                  <span className="text-xl">+256 700 000 000</span>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Mail className="text-white/60" />
                </div>
                <div>
                  <span className="text-xs font-bold tracking-widest text-white/40 block uppercase mb-1">Email Us</span>
                  <span className="text-xl">info@jjaudio.ug</span>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <MapPin className="text-white/60" />
                </div>
                <div>
                  <span className="text-xs font-bold tracking-widest text-white/40 block uppercase mb-1">Visit Us</span>
                  <span className="text-xl">Kampala, Uganda</span>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a
                href="https://wa.me/256700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform"
              >
                <MessageCircle size={20} /> CHAT ON WHATSAPP
              </a>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-10 rounded-3xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest text-white/40 uppercase">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest text-white/40 uppercase">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors" placeholder="john@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-white/40 uppercase">Event Type</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors appearance-none">
                  <option className="bg-dark">Corporate Event</option>
                  <option className="bg-dark">Concert / Festival</option>
                  <option className="bg-dark">Private Wedding</option>
                  <option className="bg-dark">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-white/40 uppercase">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-white/40 transition-colors" placeholder="Tell us about your event..."></textarea>
              </div>

              <button className="w-full bg-white text-dark py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
                SEND MESSAGE <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
