import Link from "next/link";
import Logo from "../ui/Logo";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b">
      
        <Link href="/" className="text-xl font-bold">
           <Logo />
        </Link>
      

      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/contact">Contact</Link>
      </div>

      <div>
        <button className="bg-white text-black px-4 py-2 rounded">
          Get Audit
        </button>
      </div>
    </nav>
  );
}