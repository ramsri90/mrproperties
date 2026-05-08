import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-[70px] flex items-center gap-8">
        <Link href="/" className="text-2xl font-extrabold text-primary flex items-center gap-2">
          MR <span className="text-secondary">PROPERTIES</span>
        </Link>
        <ul className="flex gap-7 list-none m-0 p-0 hidden md:flex">
          <li>
            <Link href="/" className="text-primary font-semibold transition-colors">
              Buy
            </Link>
          </li>
          <li>
            <Link href="#" className="text-foreground hover:text-primary transition-colors font-medium">
              Rent
            </Link>
          </li>
          <li>
            <Link href="#" className="text-foreground hover:text-primary transition-colors font-medium">
              New Projects
            </Link>
          </li>
          <li>
            <Link href="#" className="text-foreground hover:text-primary transition-colors font-medium">
              Post Property
            </Link>
          </li>
        </ul>
        <button className="ml-auto bg-primary text-white border-none py-2 px-6 rounded-lg font-semibold cursor-pointer transition-transform hover:-translate-y-px hover:bg-[#152c6b]">
          My Account
        </button>
      </div>
    </nav>
  );
}
