import Link from "next/link";
import { Container } from "./ui/container";

const navItems = [
  { title: "Home", href: "/" },
  { title: "About", href: "#about" },
  { title: "Pricing", href: "#pricing" },
  { title: "Customers <>", href: "#customers" },
];

export default function Header() {
  return (
    <header className="py-3 sticky top-0 z-50 border-b bg-white h-fit">
      <Container>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-gray-400" />
            <h2 className="font-extrabold text-2xl hidden md:block">
              Financy.
            </h2>
          </div>

          <nav className="hidden lg:block">
            <ul className="flex gap-12 text-gray-700 font-medium">
              {navItems.map((item, idx) => (
                <li key={idx}>
                  <Link href={item.href}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-2 text-sm font-medium">
            <button className="py-2.5 px-5 w-20 bg-white  text-blue-600 outline rounded-md">
              Login
            </button>
            <button className="py-2.5 px-5 bg-blue-600 text-white rounded-md">
              Register
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}
