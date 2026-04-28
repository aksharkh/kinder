import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Heart, Palette, Music, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="relative">
      <section className="pt-10 pb-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", bounce: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-100 text-cyan-800 font-bold mb-6 border-2 border-cyan-200">
              <Sun className="w-5 h-5 text-yellow-500 animate-[spin_10s_linear_infinite]" /> Enrolling for Fall 2026!
            </div>
            <h1 className="text-6xl lg:text-8xl font-black leading-[1.1] mb-6 text-fuchsia-900">
              Where <span className="text-pink-500">Play</span> <br/>
              Meets <span className="text-cyan-500">Learning!</span>
            </h1>
            <p className="text-2xl text-fuchsia-700/80 mb-10 font-medium leading-relaxed">
              A magical place for your little ones to grow, create, and discover the world with joy.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link to="/enroll" className="px-8 py-4 bg-pink-500 hover:bg-pink-400 text-white font-black text-xl rounded-full transition-transform hover:scale-105 active:scale-95 shadow-xl flex items-center gap-2 border-b-4 border-pink-600 active:border-b-0 active:mt-1">
                Enroll Now <ArrowRight className="w-6 h-6" />
              </Link>
              <Link to="/story" className="px-8 py-4 bg-white hover:bg-fuchsia-50 text-fuchsia-600 font-black text-xl rounded-full transition-transform hover:scale-105 active:scale-95 shadow-lg border-4 border-fuchsia-100 flex items-center">
                Our Story
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] border-8 border-white shadow-2xl overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-500 cursor-pointer">
              <img src="https://images.unsplash.com/photo-1587691592099-24045742c181?q=80&w=2073&auto=format&fit=crop" alt="Kids playing" className="w-full h-auto object-cover" />
            </div>
            <motion.div 
              animate={{ y: [-10, 10, -10] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-[-30px] right-[-30px] text-yellow-400 z-20 drop-shadow-xl"
            >
              <Star className="w-24 h-24 fill-current" />
            </motion.div>
            <motion.div 
              animate={{ y: [10, -10, 10] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-[-20px] left-[-20px] bg-cyan-400 text-white p-4 rounded-full z-20 drop-shadow-xl border-4 border-white"
            >
              <Palette className="w-10 h-10" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-fuchsia-900 mb-6">Why Parents Love Us</h2>
            <p className="text-2xl text-fuchsia-600 font-medium">Because we put fun at the heart of learning!</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: Heart, title: 'Caring Staff', color: 'bg-pink-100 text-pink-500 border-pink-300', iconBg: 'bg-pink-50' },
              { icon: Palette, title: 'Creative Arts', color: 'bg-cyan-100 text-cyan-500 border-cyan-300', iconBg: 'bg-cyan-50' },
              { icon: Music, title: 'Music & Move', color: 'bg-yellow-100 text-yellow-500 border-yellow-300', iconBg: 'bg-yellow-50' },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -15, rotate: idx % 2 === 0 ? 2 : -2 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className={`p-10 rounded-[3rem] border-4 shadow-xl flex flex-col items-center text-center cursor-pointer ${feature.color}`}
              >
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-8 shadow-inner border-4 border-white ${feature.iconBg}`}>
                  <feature.icon className="w-12 h-12" />
                </div>
                <h3 className="text-3xl font-black text-fuchsia-900">{feature.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-[4rem] p-16 text-center border-8 border-yellow-300 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-100 rounded-full mix-blend-multiply blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-100 rounded-full mix-blend-multiply blur-2xl"></div>
          
          <h2 className="text-5xl font-black text-fuchsia-900 mb-8 relative z-10">Ready for the adventure?</h2>
          <p className="text-2xl text-fuchsia-600 mb-12 relative z-10 max-w-2xl mx-auto">
            Spaces for our upcoming term are filling up fast. Secure your child's spot today!
          </p>
          <Link to="/enroll" className="inline-block px-12 py-6 bg-cyan-500 hover:bg-cyan-400 text-white font-black text-2xl rounded-full transition-transform hover:scale-110 active:scale-95 shadow-[0_10px_30px_rgba(6,182,212,0.4)] relative z-10 border-b-8 border-cyan-600 active:border-b-0 active:mt-2">
            Let's Go! 🚀
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
