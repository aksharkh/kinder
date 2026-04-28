import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Music, BookOpen, Trees, Droplets } from 'lucide-react';

const Activities: React.FC = () => {
  const activities = [
    { icon: Palette, title: 'Messy Art', desc: 'Finger painting, clay molding, and pure creative chaos. Aprons required!', color: 'bg-pink-100 text-pink-500 border-pink-300' },
    { icon: Music, title: 'Rhythm & Rhyme', desc: 'Singing, dancing, and learning about instruments from around the world.', color: 'bg-yellow-100 text-yellow-500 border-yellow-300' },
    { icon: Trees, title: 'Nature Explorers', desc: 'Outdoor play, bug hunting, and learning to love our planet.', color: 'bg-green-100 text-green-500 border-green-300' },
    { icon: BookOpen, title: 'Story Time', desc: 'Interactive reading sessions that transport us to magical lands.', color: 'bg-cyan-100 text-cyan-500 border-cyan-300' },
    { icon: Droplets, title: 'Sensory Play', desc: 'Water tables, sandboxes, and tactile learning stations.', color: 'bg-purple-100 text-purple-500 border-purple-300' },
  ];

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-24"
      >
        <h1 className="text-6xl md:text-8xl font-black text-fuchsia-900 mb-8">Busy <span className="text-yellow-500">Bees!</span></h1>
        <p className="text-2xl text-fuchsia-600 max-w-3xl mx-auto font-medium">
          A sneak peek into our daily adventures.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {activities.map((act, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, type: "spring", bounce: 0.4 }}
            whileHover={{ y: -10, rotate: idx % 2 === 0 ? 3 : -3 }}
            className={`p-10 rounded-[3rem] border-4 shadow-xl flex flex-col items-center text-center bg-white ${act.color.split(' ')[2]}`}
          >
            <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-8 ${act.color.split(' ')[0]} ${act.color.split(' ')[1]}`}>
              <act.icon className="w-12 h-12" />
            </div>
            <h3 className="text-3xl font-black text-fuchsia-900 mb-4">{act.title}</h3>
            <p className="text-xl text-fuchsia-700/80 font-medium">{act.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Activities;
