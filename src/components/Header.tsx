function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black via-[#0a0a0a] to-black/98 backdrop-blur-xl border-b border-blue-500/20 shadow-2xl shadow-blue-500/10">
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="header-grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(96, 165, 250, 0.05)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#header-grid)" />
          <line x1="0" y1="100%" x2="100%" y2="100%" stroke="rgba(96, 165, 250, 0.3)" strokeWidth="1"/>
        </svg>
      </div>

      <div className="relative max-w-[1800px] mx-auto px-4 sm:px-6 md:px-8 py-4 md:py-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
          <a
            href="/"
            data-instant
            className="relative group text-white text-sm md:text-base lg:text-lg tracking-wide font-semibold transition-all duration-300"
          >
            <span className="relative z-10 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-[#60A5FA] group-hover:to-[#3b82f6] transition-all duration-300">
              W.C.A.D SEDAUTOMATION
            </span>
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#60A5FA] to-[#3b82f6] group-hover:w-full transition-all duration-300" />
          </a>

          <nav className="flex items-center gap-2 text-xs md:text-sm tracking-wider font-medium">
            <a
              href="/"
              data-instant
              className="relative group px-4 py-2 text-gray-300 transition-all duration-300 hover:text-white"
            >
              <span className="relative z-10">Domov</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#60A5FA]/10 to-[#3b82f6]/10 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg" />
              <div className="absolute inset-0 border border-[#60A5FA]/0 group-hover:border-[#60A5FA]/30 transition-all duration-300 rounded-lg shadow-[0_0_15px_rgba(96,165,250,0)] group-hover:shadow-[0_0_15px_rgba(96,165,250,0.3)]" />
            </a>

            <a
              href="/about.html"
              data-instant
              className="relative group px-4 py-2 text-gray-300 transition-all duration-300 hover:text-white"
            >
              <span className="relative z-10">O Nas</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#60A5FA]/10 to-[#3b82f6]/10 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg" />
              <div className="absolute inset-0 border border-[#60A5FA]/0 group-hover:border-[#60A5FA]/30 transition-all duration-300 rounded-lg shadow-[0_0_15px_rgba(96,165,250,0)] group-hover:shadow-[0_0_15px_rgba(96,165,250,0.3)]" />
            </a>

            <a
              href="/services.html"
              data-instant
              className="relative group px-4 py-2 text-gray-300 transition-all duration-300 hover:text-white"
            >
              <span className="relative z-10">Storitve</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#60A5FA]/10 to-[#3b82f6]/10 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg" />
              <div className="absolute inset-0 border border-[#60A5FA]/0 group-hover:border-[#60A5FA]/30 transition-all duration-300 rounded-lg shadow-[0_0_15px_rgba(96,165,250,0)] group-hover:shadow-[0_0_15px_rgba(96,165,250,0.3)]" />
            </a>

            <a
              href="/contact.html"
              data-instant
              className="relative group px-4 py-2 bg-gradient-to-r from-[#60A5FA]/20 to-[#3b82f6]/20 text-[#60A5FA] border border-[#60A5FA]/30 rounded-lg transition-all duration-300 hover:from-[#60A5FA] hover:to-[#3b82f6] hover:text-black hover:border-[#60A5FA] hover:shadow-[0_0_20px_rgba(96,165,250,0.5)] hover:scale-105"
            >
              <span className="relative z-10 font-semibold">Kontakt</span>
            </a>
          </nav>

          <div className="relative group text-white text-sm md:text-base lg:text-lg tracking-wide font-semibold">
            <span className="relative z-10 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-[#60A5FA] group-hover:to-[#3b82f6] transition-all duration-300">
              AUTOMATION LAB
            </span>
            <div className="absolute -bottom-1 right-0 w-0 h-0.5 bg-gradient-to-l from-[#60A5FA] to-[#3b82f6] group-hover:w-full transition-all duration-300" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#60A5FA]/50 to-transparent" />
    </header>
  );
}

export default Header;
