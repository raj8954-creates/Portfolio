import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-dark py-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold text-gradient mb-4"
          >
            Raj Ajmera
          </motion.div>
          
          <p className="text-gray-400 mb-6">
            Building the future, one line of code at a time.
          </p>

          <div className="flex justify-center space-x-6 mb-6">
            {[
              { name: 'Home', href: '#home' },
              { name: 'About', href: '#about' },
              { name: 'Projects', href: '#projects' },
              { name: 'Contact', href: '#contact' }
            ].map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                whileHover={{ scale: 1.1, color: '#3B82F6' }}
                className="text-gray-400 hover:text-primary transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="border-t border-gray-800 pt-6"
          >
            <p className="text-gray-500 text-sm">
              © 2024 Raj Ajmera. All rights reserved. Made with ❤️ and React.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;