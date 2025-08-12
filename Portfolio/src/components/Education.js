import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const educationData = [
    {
      institution: "Marwadi University, Rajkot",
      degree: "B.E. Computer Engineering",
      period: "2021–2025",
      grade: "CGPA: 8.30",
      icon: "🎓"
    },
    {
      institution: "Shakti School",
      degree: "12th Grade",
      period: "2021",
      grade: "81%",
      icon: "📚"
    },
    {
      institution: "Dholakiya School",
      degree: "10th Grade",
      period: "2019",
      grade: "85%",
      icon: "🏫"
    }
  ];

  return (
    <section id="education" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-secondary"></div>

          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-dark-light p-6 rounded-lg border border-gray-700 shadow-lg"
                  >
                    <div className="text-4xl mb-4">{edu.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{edu.institution}</h3>
                    <p className="text-primary font-semibold mb-2">{edu.degree}</p>
                    <p className="text-gray-400 mb-2">{edu.period}</p>
                    <p className="text-secondary font-bold">{edu.grade}</p>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-6 h-6 bg-gradient-to-r from-primary to-secondary rounded-full border-4 border-dark z-10 flex-shrink-0"
                />

                <div className="w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;