'use client';

const Header = () => {
  return (
    <header className="absolute top-0 left-0 right-0 p-6 bg-transparent z-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white font-heading tracking-tighter">Virtual Try-On</h1>
        <div className="w-8 h-8 bg-white/10 rounded-full"></div>
      </div>
    </header>
  );
};

export default Header;
