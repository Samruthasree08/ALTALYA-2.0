export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="container-custom flex items-center justify-between py-5">
        <h1 className="text-xl font-semibold tracking-wide">
          Altalya
        </h1>

        <nav className="hidden gap-8 md:flex">
          <a href="#">Programs</a>
          <a href="#">Internships</a>
          <a href="#">Community</a>
          <a href="#">About</a>
        </nav>
      </div>
    </header>
  );
}