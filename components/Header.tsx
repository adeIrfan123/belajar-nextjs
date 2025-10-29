import Image from "next/image";
import Link from "next/link";
import ThemeSwitcher from "./ThemeSwitcher";

function Header() {
  return (
    <header className="header">
      <nav>
        <div className="logo">
          <Link href="/">
            <Image
              alt="logo next js"
              src="https://cdn.worldvectorlogo.com/logos/next.svg"
              width={30}
              height={30}
            />
          </Link>
        </div>
        <div className="nav-links">
          <Link href={"/"}>Home</Link>
          <Link href={"/about"}>About</Link>
          <Link href={"/posts"}>All Post</Link>
        </div>
        <ThemeSwitcher />
      </nav>
    </header>
  );
}

export default Header;
