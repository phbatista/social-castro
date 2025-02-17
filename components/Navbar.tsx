import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-red-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/">
          <h1 className="text-2xl font-bold">Social Castro</h1>
        </Link>
        <div className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/ferramentas">Ferramentas</Link>
          <Link href="#contato">Contato</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
