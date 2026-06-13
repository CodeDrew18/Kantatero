"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-primary/10"
    >
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center max-w-7xl">
        <Link href="/" className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent hover:from-primary hover:to-primary transition-all">
          Kantatero
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <Link href="/about" className="text-muted-foreground hover:text-foreground px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium">
            About
          </Link>
          <Link href="/contact" className="text-muted-foreground hover:text-foreground px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium">
            Contact
          </Link>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="#" className="bg-gradient-to-r from-primary to-primary/80 text-foreground rounded-full px-6 py-2 ml-2 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 font-medium text-sm shadow-lg shadow-primary/20">
              Sign Up
            </Link>
          </motion.div>
        </div>
      </nav>
    </motion.header>
  );
};

export default Header;
