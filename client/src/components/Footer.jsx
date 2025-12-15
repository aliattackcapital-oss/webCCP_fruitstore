const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-green-600 via-green-700 to-green-600 text-white mt-auto shadow-2xl">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left side - Fruit Store title with attractive font */}
          <div className="flex items-center">
            <h2 
              className="text-4xl md:text-5xl font-bold tracking-wide drop-shadow-lg"
              style={{ fontFamily: "'Pacifico', cursive" }}
            >
              Fruit Store
            </h2>
          </div>
          
          {/* Right side - Created with love */}
          <div className="flex items-center gap-2 text-base md:text-lg">
            <span className="opacity-90">Created with</span>
            <span className="text-red-400 animate-pulse text-2xl">❤️</span>
            <span className="opacity-90">by</span>
            <span className="font-semibold bg-white/10 px-3 py-1 rounded-lg backdrop-blur-sm">
              Ali, Anum and Javeria
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

