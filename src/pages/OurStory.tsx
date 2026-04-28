import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sun, Smile } from 'lucide-react';

const OurStory: React.FC = () => {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-24"
      >
        <h1 className="text-6xl md:text-8xl font-black text-fuchsia-900 mb-8">Once upon a <span className="text-pink-500">time...</span></h1>
        <p className="text-2xl text-fuchsia-600 max-w-3xl mx-auto font-medium leading-relaxed">
          Little Stars started in 2010 with a simple idea: early education shouldn't feel like school. It should feel like an adventure.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <div className="flex items-center gap-4 mb-6 text-cyan-500">
            <Heart className="w-10 h-10 fill-current" />
            <h2 className="text-4xl font-black">Our Philosophy</h2>
          </div>
          <p className="text-xl text-fuchsia-800 leading-relaxed font-medium mb-6">
            We believe children learn best when they are happy, secure, and actively engaged. Our play-based curriculum is designed to spark curiosity and foster independence.
          </p>
          <p className="text-xl text-fuchsia-800 leading-relaxed font-medium">
            Every day is a new opportunity to discover, create, and make wonderful friends in a loving environment.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, rotate: -5 }}
          whileInView={{ opacity: 1, rotate: 3 }}
          viewport={{ once: true }}
          className="order-1 md:order-2 rounded-[3rem] overflow-hidden border-8 border-cyan-200 shadow-2xl relative"
        >
          <img src="https://images.unsplash.com/photo-1545607590-95166fbd28fb?q=80&w=2070&auto=format&fit=crop" alt="Kids learning" className="w-full h-full object-cover" />
        </motion.div>
      </div>

      <div className="bg-white rounded-[4rem] p-16 border-8 border-pink-200 shadow-2xl relative overflow-hidden">
        <div className="absolute top-[-50px] right-[-50px] text-yellow-400 opacity-20">
          <Sun className="w-64 h-64 animate-[spin_20s_linear_infinite]" />
        </div>
        <div className="text-center relative z-10">
          <Smile className="w-20 h-20 text-pink-500 mx-auto mb-8" />
          <h2 className="text-5xl font-black text-fuchsia-900 mb-8">Meet Our Magic Makers</h2>
          <p className="text-2xl text-fuchsia-600 max-w-4xl mx-auto font-medium leading-relaxed">
            Our teachers aren't just educators; they are storytellers, boo-boo kissers, art critics, and professional puddle jumpers. All staff are fully certified in early childhood education and pediatric first aid.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
