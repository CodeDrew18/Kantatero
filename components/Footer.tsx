const Footer = () => {
  return (
    <footer className="bg-card border-t border-primary/10">
      <div className="container mx-auto px-6 py-16 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-foreground font-bold mb-4 font-heading text-sm uppercase tracking-wide">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">About</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Jobs</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-foreground font-bold mb-4 font-heading text-sm uppercase tracking-wide">Community</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">For Artists</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Developers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Advertising</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-foreground font-bold mb-4 font-heading text-sm uppercase tracking-wide">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Support</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Web Player</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Mobile App</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-foreground font-bold mb-4 font-heading text-sm uppercase tracking-wide">Follow</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors flex items-center justify-center text-primary text-sm font-bold">f</a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors flex items-center justify-center text-primary text-sm font-bold">𝕏</a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors flex items-center justify-center text-primary text-sm font-bold">in</a>
            </div>
          </div>
        </div>
        <div className="border-t border-primary/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">&copy; 2026 Kantatero. All rights reserved.</p>
            <div className="flex gap-6 text-muted-foreground text-sm">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
