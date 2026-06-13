"use client";
import { motion } from 'framer-motion';
import FeatureCard from '@/components/FeatureCard';

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="min-h-screen flex items-center justify-center text-center relative overflow-hidden pt-20"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"></div>
        <div className="relative z-10 px-6">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 max-w-4xl mx-auto font-heading tracking-tight leading-tight"
          >
            Music for <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Everyone</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Stream millions of songs, podcasts, and audiobooks. Ad-free listening, high-quality audio.
          </motion.p>
          <motion.button 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary to-primary/80 text-foreground rounded-full px-12 py-4 font-bold hover:from-primary/90 hover:to-primary/70 transition-all shadow-lg shadow-primary/30 font-heading"
          >
            Start Listening Free
          </motion.button>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4 font-heading">Why Choose Kantatero</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Premium features designed to enhance your listening experience with cutting-edge technology</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon="🎵" 
              title="Vast Music Library" 
              description="Access millions of songs from all your favorite artists and discover new music tailored to your taste." 
              index={0}
            />
            <FeatureCard 
              icon="📻" 
              title="Personalized Radio" 
              description="Create custom radio stations based on your favorite songs and artists for endless entertainment." 
              index={1}
            />
            <FeatureCard 
              icon="⚡" 
              title="Offline Listening" 
              description="Download your favorite tracks and listen anywhere, anytime, even without an internet connection." 
              index={2}
            />
            <FeatureCard 
              icon="🎧" 
              title="High Quality Audio" 
              description="Experience crystal-clear sound with our premium audio quality for the ultimate listening experience." 
              index={3}
            />
            <FeatureCard 
              icon="👥" 
              title="Social Sharing" 
              description="Share your favorite tracks and playlists with friends and see what they're listening to." 
              index={4}
            />
            <FeatureCard 
              icon="🌍" 
              title="Global Community" 
              description="Connect with music lovers worldwide and explore trending playlists from every corner of the globe." 
              index={5}
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4 font-heading">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Choose the perfect plan for your listening needs</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[{
              name: 'Free',
              price: '$0',
              description: 'Perfect for exploring',
              features: ['Ad-supported playback', 'Standard quality audio', 'Mobile & web access', 'Limited skips']
            }, {
              name: 'Premium',
              price: '$11.99',
              description: 'Most popular',
              features: ['Ad-free listening', 'High quality audio', 'Offline downloads', 'Unlimited skips', 'Lyrics & transcripts'],
              popular: true
            }, {
              name: 'Family',
              price: '$17.99',
              description: 'For 6 members',
              features: ['6 Premium accounts', 'Ad-free for all', 'Parental controls', 'Family Mix playlist', 'Offline downloads']
            }].map((plan, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`rounded-2xl p-8 border transition-all ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-primary to-primary/80 border-primary shadow-2xl scale-105' 
                    : 'bg-card border-primary/10 hover:border-primary/40'
                }`}
              >
                {plan.popular && (
                  <span className="inline-block bg-foreground/20 text-primary px-3 py-1 rounded-full text-xs font-bold mb-3 font-heading">
                    POPULAR
                  </span>
                )}
                <h3 className={`text-2xl font-bold mb-1 font-heading ${plan.popular ? 'text-foreground' : 'text-foreground'}`}>{plan.name}</h3>
                <p className={`text-sm mb-6 ${plan.popular ? 'text-foreground/80' : 'text-muted-foreground'}`}>{plan.description}</p>
                <div className="mb-6">
                  <span className={`text-4xl font-bold ${plan.popular ? 'text-foreground' : 'text-foreground'}`}>{plan.price}</span>
                  <span className={`ml-2 ${plan.popular ? 'text-foreground/80' : 'text-muted-foreground'}`}>/month</span>
                </div>
                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className={`flex items-center gap-3 text-sm ${plan.popular ? 'text-foreground/90' : 'text-muted-foreground'}`}>
                      <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-full font-bold transition-all font-heading ${
                    plan.popular
                      ? 'bg-foreground text-primary hover:bg-foreground/90'
                      : 'bg-primary text-foreground hover:bg-primary/90'
                  }`}>
                  Get Started
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-heading">Ready to Start?</h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">Join millions of listeners enjoying premium music streaming. Start your free trial today.</p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary to-primary/80 text-foreground rounded-full px-12 py-4 font-bold hover:from-primary/90 hover:to-primary/70 transition-all shadow-lg shadow-primary/30 text-lg font-heading inline-block"
          >
            Create Free Account
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}
