"use client";
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <main className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl text-center"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6 font-heading tracking-tight">About Kantatero</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
            We believe music is the universal language that connects people. Our mission is to make every song, podcast, and audiobook accessible to everyone, everywhere.
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6 border-t border-primary/10">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 font-heading">Our Story</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Founded in 2015, Kantatero started with a simple vision: to revolutionize how people discover, listen to, and share music. What began in a small garage has grown into a global platform trusted by millions of music lovers worldwide.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, we&apos;re committed to supporting artists, connecting communities, and providing the best listening experience on the planet. Every day, our team works tirelessly to innovate and improve, because we believe great music deserves a great platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center font-heading">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{
              title: 'Innovation',
              description: 'We push boundaries and embrace new technologies to create groundbreaking experiences.',
              icon: '⚡'
            }, {
              title: 'Integrity',
              description: 'We operate with transparency and honesty in everything we do, treating our users and artists fairly.',
              icon: '🤝'
            }, {
              title: 'Inclusivity',
              description: 'We believe in creating a platform where everyone is welcome and every voice can be heard.',
              icon: '🌍'
            }].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-card border border-primary/10 hover:border-primary/40 p-8 rounded-2xl transition-all"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold mb-4 font-heading">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-6 border-t border-primary/10">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center font-heading">Meet Our Team</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {['Alex Chen', 'Sarah Johnson', 'Marcus Lee', 'Emma Rodriguez'].map((name, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center group"
              >
                <div className="w-32 h-32 bg-gradient-to-br from-primary to-primary/70 rounded-full mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-primary/50 transition-all duration-300"></div>
                <h3 className="text-xl font-bold font-heading">{name}</h3>
                <p className="text-muted-foreground">Founding Member</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
