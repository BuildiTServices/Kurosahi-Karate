import React, { useState, useEffect } from 'react';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [page, setPage] = useState('home'); // 'home' or 'join'

  useEffect(() => {
    const handleScroll = () => {
      // Sticky navbar shrink logic
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Dynamic active section logic
      if (page === 'home') {
        const sections = ['home', 'about', 'events', 'gallery', 'contact'];
        const scrollPosition = window.scrollY + 150;

        for (const section of sections) {
          const el = document.getElementById(section);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(section);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page]);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Events', id: 'events' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ];

  const navigateToJoin = () => {
    setPage('join');
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    setPage('home');
    window.scrollTo(0, 0);
  };

  return (
    <div className="font-sans bg-black text-white">
      
      {/* -------------------- STICKY NAVIGATION BAR -------------------- */}
      <nav className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 lg:px-16 transition-all duration-300 ${
        isScrolled 
          ? 'py-1.5 bg-[#0f0202] border-b border-[#991b1b]/30 shadow-md' 
          : 'py-3.5 bg-[#140202] border-b border-transparent'
      }`}>
        {/* Logo */}
        <button onClick={navigateToHome} className="flex items-center">
          <img 
            src="/logo.png" 
            alt="Dojo Logo" 
            className={`w-auto object-contain transition-all duration-300 ${
              isScrolled ? 'h-7 md:h-8' : 'h-10 md:h-12'
            }`} 
          />
        </button>
        
        {/* Syncing Links */}
        <ul className="hidden lg:flex gap-8 text-xs font-bold tracking-widest uppercase">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a 
                href={`#${link.id}`} 
                onClick={(e) => {
                  if (page !== 'home') {
                    setPage('home');
                  }
                }}
                className={`transition-all duration-200 pb-1 border-b-2 ${
                  page === 'home' && activeSection === link.id 
                    ? 'text-[#991b1b] border-[#991b1b]' 
                    : 'text-white/60 hover:text-white border-transparent'
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {page === 'home' ? (
        <>
          {/* -------------------- HOME / HERO SECTION -------------------- */}
          <div id="home" className="relative min-h-screen w-full overflow-hidden bg-black text-white flex flex-col">
            {/* Background Video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute top-0 left-0 min-h-full min-w-full object-cover z-0 scale-[1.3] translate-x-[15%]"
            >
              <source src="/hero_background.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Overlay to darken the video for text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-10"></div>

            {/* Main Content Wrapper */}
            <div className="relative z-20 flex flex-col min-h-screen w-full pt-20">
              <main className="flex-1 flex flex-col justify-center px-8 lg:px-16 w-full max-w-4xl pb-20">
                {/* Main Headline */}
                <h1 style={{ fontFamily: '"Anton", sans-serif', WebkitTextStroke: '1px currentColor' }} className="text-7xl md:text-8xl lg:text-[8rem] font-black leading-[0.9] uppercase mb-8 tracking-wide">
                  <span className="text-white drop-shadow-md">KUROSAHI</span><br />
                  <span className="text-[#991b1b] drop-shadow-lg">KARATE</span>
                </h1>

                {/* Description */}
                <p className="text-gray-100 text-xl md:text-2xl font-black leading-relaxed max-w-2xl mb-10 tracking-widest uppercase">
                  DISCIPLINE, CONSISTENCY, AND HONOR.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={navigateToJoin} 
                    className="bg-[#991b1b] hover:bg-red-800 text-white font-bold px-8 py-3.5 rounded-md transition-all uppercase tracking-wide"
                  >
                    Join Academy
                  </button>
                </div>
              </main>
            </div>
          </div>

          {/* -------------------- ABOUT SECTION -------------------- */}
          <section id="about" className="w-full h-screen bg-[#7f1d1d] p-2 md:p-4 lg:p-6 relative flex items-center justify-center overflow-hidden pt-20">
            {/* Inner Beige Card */}
            <div className="relative w-full h-full max-w-7xl bg-[#f2e6d6] rounded-2xl border border-red-950/10 shadow-2xl p-6 md:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10 overflow-hidden">
              
              {/* Left Content Area */}
              <div className="w-full lg:w-1/2 text-[#1a1a1a] z-10 flex flex-col items-start justify-center h-full">
                {/* Simple Heading */}
                <h2 style={{ fontFamily: '"Anton", sans-serif' }} className="text-5xl md:text-6xl lg:text-7xl font-black uppercase mb-6 tracking-wide text-[#991b1b] drop-shadow-sm">
                  About
                </h2>

                {/* Paragraph Description */}
                <p className="text-sm md:text-base font-medium leading-relaxed max-w-md mb-8 text-gray-700">
                  Kurosahi Karate is a traditional martial arts academy. It consists of intense physical conditioning, mental fortitude training, and elite combat techniques designed to forge unbreakable warriors.
                </p>

                {/* CTA Button */}
                <button 
                  onClick={navigateToJoin} 
                  className="bg-[#991b1b] hover:bg-red-800 text-white font-bold text-xs md:text-sm uppercase tracking-widest px-8 md:px-10 py-3 rounded shadow-[4px_4px_0px_rgba(26,26,26,1)] transition-all transform active:translate-y-1 active:shadow-[0px_0px_0px_rgba(26,26,26,1)] hover:shadow-[5px_5px_0px_rgba(26,26,26,1)]"
                >
                  Join the Dojo
                </button>
              </div>

              {/* Right Image Area */}
              <div className="w-full lg:w-1/2 h-full max-h-[50vh] lg:max-h-[80vh] relative flex items-center justify-center mt-6 lg:mt-0">
                <img 
                  src="/about_char_processed.png" 
                  alt="Martial Arts Character" 
                  className="max-w-full max-h-full lg:scale-105 object-contain drop-shadow-2xl z-10"
                />
              </div>
            </div>
          </section>

          {/* -------------------- EVENTS SECTION (BLACK) -------------------- */}
          <section id="events" className="w-full h-screen bg-black p-4 md:p-8 lg:p-12 relative flex items-center justify-center overflow-hidden pt-20">
            <div className="w-full max-w-7xl flex flex-col justify-center h-full">
              <h2 style={{ fontFamily: '"Anton", sans-serif' }} className="text-5xl md:text-6xl lg:text-7xl font-black uppercase mb-8 tracking-wide text-[#991b1b] drop-shadow-sm">
                Events
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
                <div className="bg-[#140202] border border-[#991b1b]/20 p-6 rounded-lg hover:border-[#991b1b]/50 transition-all">
                  <span className="text-[#991b1b] text-xs font-bold uppercase tracking-widest block mb-2">Ceremony</span>
                  <h3 className="text-xl font-bold mb-3 uppercase">Belt Promotion</h3>
                  <p className="text-gray-400 text-sm">Our quarterly promotion and grading ceremony. Students test their limits to advance ranks.</p>
                </div>
                
                <div className="bg-[#140202] border border-[#991b1b]/20 p-6 rounded-lg hover:border-[#991b1b]/50 transition-all">
                  <span className="text-[#991b1b] text-xs font-bold uppercase tracking-widest block mb-2">Seminar</span>
                  <h3 className="text-xl font-bold mb-3 uppercase">Katana Defense</h3>
                  <p className="text-gray-400 text-sm">Special defense classes focused on classical weapons integration and weapon avoidance basics.</p>
                </div>

                <div className="bg-[#140202] border border-[#991b1b]/20 p-6 rounded-lg hover:border-[#991b1b]/50 transition-all">
                  <span className="text-[#991b1b] text-xs font-bold uppercase tracking-widest block mb-2">Competition</span>
                  <h3 className="text-xl font-bold mb-3 uppercase">Dojo Tournament</h3>
                  <p className="text-gray-400 text-sm">Intra-dojo tournament. Test your skills, respect your peers, and discover your true limits.</p>
                </div>
              </div>
            </div>
          </section>

          {/* -------------------- GALLERY SECTION (BLACK) -------------------- */}
          <section id="gallery" className="w-full h-screen bg-[#0a0202] p-4 md:p-8 lg:p-12 relative flex items-center justify-center overflow-hidden pt-20">
            <div className="w-full max-w-7xl flex flex-col justify-center h-full">
              <h2 style={{ fontFamily: '"Anton", sans-serif' }} className="text-5xl md:text-6xl lg:text-7xl font-black uppercase mb-8 tracking-wide text-white drop-shadow-sm">
                Gallery
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl h-[50vh]">
                <div className="bg-[#140202] border border-[#991b1b]/10 rounded overflow-hidden flex items-center justify-center hover:scale-[1.02] transition-all group relative">
                  <div className="absolute inset-0 bg-[#991b1b]/10 group-hover:bg-[#991b1b]/30 transition-all"></div>
                  <span className="text-[10px] text-white/50 tracking-widest font-bold uppercase z-10">DOJO SPARRING</span>
                </div>
                <div className="bg-[#140202] border border-[#991b1b]/10 rounded overflow-hidden flex items-center justify-center hover:scale-[1.02] transition-all group relative">
                  <div className="absolute inset-0 bg-[#991b1b]/10 group-hover:bg-[#991b1b]/30 transition-all"></div>
                  <span className="text-[10px] text-white/50 tracking-widest font-bold uppercase z-10">KATA DRILLS</span>
                </div>
                <div className="bg-[#140202] border border-[#991b1b]/10 rounded overflow-hidden flex items-center justify-center hover:scale-[1.02] transition-all group relative">
                  <div className="absolute inset-0 bg-[#991b1b]/10 group-hover:bg-[#991b1b]/30 transition-all"></div>
                  <span className="text-[10px] text-white/50 tracking-widest font-bold uppercase z-10">MEDITATION</span>
                </div>
                <div className="bg-[#140202] border border-[#991b1b]/10 rounded overflow-hidden flex items-center justify-center hover:scale-[1.02] transition-all group relative">
                  <div className="absolute inset-0 bg-[#991b1b]/10 group-hover:bg-[#991b1b]/30 transition-all"></div>
                  <span className="text-[10px] text-white/50 tracking-widest font-bold uppercase z-10">GRADUATION</span>
                </div>
              </div>
            </div>
          </section>

          {/* -------------------- CONTACT SECTION (BLACK) -------------------- */}
          <section id="contact" className="w-full h-screen bg-black p-4 md:p-8 lg:p-12 relative flex items-center justify-center overflow-hidden pt-20">
            <div className="w-full max-w-7xl flex flex-col lg:flex-row justify-between items-center gap-10 h-full">
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <h2 style={{ fontFamily: '"Anton", sans-serif' }} className="text-5xl md:text-6xl lg:text-7xl font-black uppercase mb-6 tracking-wide text-[#991b1b] drop-shadow-sm">
                  Contact
                </h2>
                
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 max-w-md">
                  Reach out to begin your martial arts journey. Visit the Dojo, give us a call, or send us a message directly.
                </p>
                
                <div className="text-xs uppercase tracking-widest space-y-4 font-bold text-white/80">
                  <p><span className="text-[#991b1b] mr-2">Address:</span> 12 Shinobi Way, Shadow District</p>
                  <p><span className="text-[#991b1b] mr-2">Phone:</span> +1 (555) 987-6543</p>
                  <p><span className="text-[#991b1b] mr-2">Email:</span> dojo@kurosahikarate.com</p>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2 max-w-md bg-[#0f0202] border border-[#991b1b]/20 p-6 md:p-8 rounded-lg shadow-xl">
                <form className="space-y-4 text-xs font-bold uppercase tracking-widest" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block mb-2 text-gray-400">Name</label>
                    <input type="text" className="w-full bg-[#1c0606] border border-[#991b1b]/30 rounded p-3 text-white focus:outline-none focus:border-[#991b1b]" />
                  </div>
                  <div>
                    <label className="block mb-2 text-gray-400">Email</label>
                    <input type="email" className="w-full bg-[#1c0606] border border-[#991b1b]/30 rounded p-3 text-white focus:outline-none focus:border-[#991b1b]" />
                  </div>
                  <div>
                    <label className="block mb-2 text-gray-400">Message</label>
                    <textarea rows="3" className="w-full bg-[#1c0606] border border-[#991b1b]/30 rounded p-3 text-white focus:outline-none focus:border-[#991b1b]"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-[#991b1b] hover:bg-red-800 text-white font-bold py-3.5 rounded transition-all uppercase tracking-wide">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </section>
        </>
      ) : (
        /* -------------------- JOIN ACADEMY / COMING SOON PAGE -------------------- */
        <div className="w-full min-h-screen bg-black flex flex-col justify-center items-center px-6 relative z-10 pt-20">
          {/* Subtle red background gradient behind text */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(153,27,27,0.15)_0%,_transparent_60%)] pointer-events-none"></div>

          <div className="max-w-2xl text-center flex flex-col items-center">
            {/* Dojo Logo */}
            <img src="/logo.png" alt="Dojo Logo" className="h-28 w-auto object-contain mb-8 drop-shadow-[0_0_15px_rgba(153,27,27,0.3)]" />

            {/* Dojo Name */}
            <h1 style={{ fontFamily: '"Anton", sans-serif' }} className="text-4xl md:text-6xl font-black uppercase tracking-wider text-white mb-2">
              KUROSAHI KARATE
            </h1>

            {/* Coming Soon Alert */}
            <h2 className="text-[#991b1b] text-xl md:text-2xl font-bold uppercase tracking-widest mb-6 animate-pulse">
              COMING SOON
            </h2>

            {/* Paragraph */}
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-10 max-w-md">
              We are currently preparing our registration portal. Get ready to begin your journey towards absolute discipline and power.
            </p>

            {/* CTA to return home */}
            <button 
              onClick={navigateToHome} 
              className="bg-transparent hover:bg-white/5 border border-white/20 hover:border-white text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded transition-all"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* -------------------- FOOTER -------------------- */}
      <footer className="w-full bg-[#0a0202] py-12 px-8 lg:px-16 border-t border-white/5 text-gray-500 text-xs z-20 relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <button onClick={navigateToHome}>
              <img src="/logo.png" alt="Dojo Logo" className="h-10 w-auto object-contain brightness-75 hover:brightness-100 transition-all" />
            </button>
            <p className="text-center md:text-left text-gray-600 font-medium">
              &copy; {new Date().getFullYear()} KUROSAHI KARATE. All rights reserved.
            </p>
          </div>

          {/* Footer Links */}
          <ul className="flex flex-wrap justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a 
                  href={`#${link.id}`} 
                  onClick={() => {
                    if (page !== 'home') {
                      setPage('home');
                    }
                  }} 
                  className="hover:text-[#991b1b] transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

    </div>
  );
}

export default App;
