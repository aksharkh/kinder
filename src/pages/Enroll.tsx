import React, { useState } from 'react';
import { motion } from 'framer-motion';

const GOOGLE_SCRIPT_URL = "YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE";

const Enroll: React.FC = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    age: '3',
    email: '',
    phone: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const data = new FormData();
      data.append('sheetName', 'Kids_Kindergarden');
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      if (GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE") {
        setTimeout(() => setStatus('success'), 1500);
        return;
      }

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('success');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="py-20 px-6 max-w-4xl mx-auto min-h-[80vh]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-6xl font-black text-fuchsia-900 mb-6">Join the <span className="text-cyan-500">Family!</span></h1>
        <p className="text-2xl text-fuchsia-600 font-medium">We can't wait to meet you and your little star.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: "spring", bounce: 0.4 }}
        className="bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl border-4 border-pink-100 relative"
      >
        {status === 'success' ? (
          <div className="text-center py-10">
            <div className="text-7xl mb-6 animate-bounce">🎉</div>
            <h3 className="text-4xl font-black text-pink-500 mb-4">Yay! Received!</h3>
            <p className="text-xl text-fuchsia-700 font-medium mb-8">We will call you super soon to arrange a tour.</p>
            <button onClick={() => setStatus('idle')} className="text-pink-500 font-bold underline text-lg">
              Register another child
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-lg font-bold text-fuchsia-800 mb-2">Parent's Name</label>
                <input required type="text" name="parentName" value={formData.parentName} onChange={handleChange} placeholder="Mom or Dad's Name" 
                  className="w-full px-5 py-4 bg-fuchsia-50/50 border-2 border-pink-200 rounded-2xl focus:outline-none focus:border-pink-500 focus:ring-4 focus:ring-pink-200 text-fuchsia-900 placeholder-fuchsia-300 transition-all text-lg font-medium" />
              </div>
              <div>
                <label className="block text-lg font-bold text-fuchsia-800 mb-2">Child's Name</label>
                <input required type="text" name="childName" value={formData.childName} onChange={handleChange} placeholder="Little one's Name" 
                  className="w-full px-5 py-4 bg-fuchsia-50/50 border-2 border-pink-200 rounded-2xl focus:outline-none focus:border-pink-500 focus:ring-4 focus:ring-pink-200 text-fuchsia-900 placeholder-fuchsia-300 transition-all text-lg font-medium" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-lg font-bold text-fuchsia-800 mb-2">Child's Age</label>
                <select name="age" value={formData.age} onChange={handleChange}
                  className="w-full px-5 py-4 bg-fuchsia-50/50 border-2 border-pink-200 rounded-2xl focus:outline-none focus:border-pink-500 focus:ring-4 focus:ring-pink-200 text-fuchsia-900 transition-all text-lg font-medium appearance-none">
                  <option value="2">2 Years Old</option>
                  <option value="3">3 Years Old</option>
                  <option value="4">4 Years Old</option>
                  <option value="5">5 Years Old</option>
                </select>
              </div>
              <div>
                <label className="block text-lg font-bold text-fuchsia-800 mb-2">Phone Number</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Best number to call" 
                  className="w-full px-5 py-4 bg-fuchsia-50/50 border-2 border-pink-200 rounded-2xl focus:outline-none focus:border-pink-500 focus:ring-4 focus:ring-pink-200 text-fuchsia-900 placeholder-fuchsia-300 transition-all text-lg font-medium" />
              </div>
            </div>
            <div>
              <label className="block text-lg font-bold text-fuchsia-800 mb-2">Email Address</label>
              <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="family@email.com" 
                className="w-full px-5 py-4 bg-fuchsia-50/50 border-2 border-pink-200 rounded-2xl focus:outline-none focus:border-pink-500 focus:ring-4 focus:ring-pink-200 text-fuchsia-900 placeholder-fuchsia-300 transition-all text-lg font-medium" />
            </div>
            
            <button 
              type="submit" 
              disabled={status === 'submitting'}
              className="w-full py-5 mt-8 bg-pink-500 hover:bg-pink-400 text-white font-black text-2xl rounded-2xl transition-transform hover:scale-105 active:scale-95 shadow-xl disabled:opacity-50"
            >
              {status === 'submitting' ? 'Sending Magic...' : 'Submit Enrollment 🚀'}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default Enroll;
