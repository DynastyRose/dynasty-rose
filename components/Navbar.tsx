export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        <div>
          <h1 className="text-xl font-bold text-[#0B1F3A]">
            DYNASTY ROSE
          </h1>

          <p className="text-xs tracking-widest text-[#C9A227]">
            INTERNATIONAL
          </p>
        </div>

        <div className="flex gap-8 text-sm font-medium text-gray-700">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Projects</a>
          <a href="#">Contact</a>
        </div>

        <button className="rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white">
          Request Consultation
        </button>

      </div>
    </nav>
  );
}