import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const achievements = [
    {
      title: "Cisco's Introduction to JavaScript",
      description: "Completed comprehensive JavaScript fundamentals course",
      icon: "🏆",
      color: "from-yellow-400 to-orange-500"
    },
    {
      title: "HTML Certificate by University of Michigan",
      description: "Earned certification in HTML and web development basics",
      icon: "📜",
      color: "from-blue-400 to-blue-600"
    },
    {
      title: "Cisco's Introduction to Cyber Security",
      description: "Gained foundational knowledge in cybersecurity principles",
      icon: "🛡️",
      color: "from-green-400 to-green-600"
    },
    {
      title: "Smart India Hackathon (SIH)",
      description: "Successfully participated in India's biggest hackathon",
      icon: "💡",
      color: "from-purple-400 to-purple-600"
    },
    {
      title: "Google AI Campus Fest",
      description: "Participated in Google's AI and technology event",
      icon: "🚀",
      color: "from-red-400 to-pink-500"
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-gradient">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
              }}
              className="group relative bg-dark-light rounded-lg p-6 border border-gray-700 hover:border-transparent transition-all duration-300 overflow-hidden"
            >
              {/* Animated background gradient */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.5, opacity: 0.1 }}
                transition={{ duration: 0.3 }}
                className={`absolute inset-0 bg-gradient-to-br ${achievement.color} rounded-lg`}
              />

              {/* Floating particles effect */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white/30 rounded-full"
                    initial={{
                      x: Math.random() * 100,
                      y: Math.random() * 100,
                      opacity: 0
                    }}
                    whileHover={{
                      y: -20,
                      opacity: 1,
                      transition: {
                        duration: 2,
                        delay: i * 0.1,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-5xl mb-4 inline-block"
                >
                  {achievement.icon}
                </motion.div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:bg-clip-text transition-all duration-300">
                  {achievement.title}
                </h3>

                <p className="text-gray-300 text-sm leading-relaxed">
                  {achievement.description}
                </p>

                {/* Badge effect */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  className="absolute top-4 right-4 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center"
                >
                  <span className="text-primary text-sm">✓</span>
                </motion.div>
              </div>

              {/* Glow effect on hover */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-20 blur-xl -z-10`}
              />
            </motion.div>
          ))}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: "5+", label: "Certifications" },
            { number: "2+", label: "Hackathons" },
            { number: "100%", label: "Dedication" },
            { number: "∞", label: "Learning" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              className="text-center p-6 bg-dark-light rounded-lg border border-gray-700"
            >
              <motion.h3
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 + 1 }}
                className="text-3xl font-bold text-gradient mb-2"
              >
                {stat.number}
              </motion.h3>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;