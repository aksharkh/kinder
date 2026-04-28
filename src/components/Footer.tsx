import React from 'react';
import { Smile, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto bg-white pt-20 pb-10 px-6 rounded-t-[3rem] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] relative z-10 border-t-8 border-pink-200">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center md:text-left">
        <div>
          <Link to="/" className="flex items-center gap-3 justify-center md:justify-start mb-6">
            <div className="bg-pink-500 text-white p-2 rounded-full transform -rotate-12">
              <Smile className="w-8 h-8" />
            </div>
            <span className="text-3xl font-black text-pink-500 tracking-tight">Little<span className="text-yellow-500">Stars</span></span>
          </Link>
          <p className="text-fuchsia-700/80 font-medium text-lg mb-6 max-w-sm mx-auto md:mx-0">
            Nurturing little minds with big dreams. A safe, magical space for your children to play, learn, and grow.
          </p>
        </div>

        <div>
          <h4 className="text-2xl font-black text-fuchsia-900 mb-6">Quick Links</h4>
          <ul className="space-y-4 text-fuchsia-700 font-bold">
            <li><Link to="/story" className="hover:text-cyan-500 transition-colors">Our Story</Link></li>
            <li><Link to="/activities" className="hover:text-pink-500 transition-colors">Fun Activities</Link></li>
            <li><Link to="/enroll" className="hover:text-yellow-500 transition-colors">Enroll Your Child</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-2xl font-black text-fuchsia-900 mb-6">Contact Us</h4>
          <ul className="space-y-4 text-fuchsia-700 font-medium text-lg">
            <li>123 Magic Lane, Toyland</li>
            <li>hello@littlestars.com</li>
            <li>(555) 123-4567</li>
          </ul>
        </div>
      </div>
      
      <div className="mt-16 pt-8 border-t-4 border-fuchsia-100 flex flex-col md:flex-row items-center justify-between text-fuchsia-600 font-bold">
        <p>© {new Date().getFullYear()} Little Stars Kindergarten.</p>
        <p className="flex items-center gap-2 mt-4 md:mt-0">Made with <Heart className="w-5 h-5 text-pink-500 fill-current" /> for kids</p>
      </div>
    </footer>
  );
};

export default Footer;
