import Image from "next/image";
import Link from "next/link";

import MobileMenu from "./MobileMenu";
import { Button } from "./ui/button";
import Wrapper from "./Wrapper";

export const navLinkS = [
  { label: "HOW WE WORK", link: "/" },
  { label: "BLOG", link: "/" },
  { label: "ACCOUNT", link: "/" },
  { label: "", link: "/" },
];

const Header = () => {
  return (
    <header className="fixed inset-x-0 top-0 w-full bg-white py-8">
      <Wrapper className="flex items-center justify-between">
        <Link href="/">
          <Image src="/logo.svg" alt="Logo" width={112} height={18} />
        </Link>
        <nav className="hidden gap-4 lg:flex lg:items-center">
          {navLinkS.map(item => (
            <Link
              key={item.label}
              href={item.link}
              className="cursor-pointer font-[karla] text-[13px] leading-[115%] font-bold tracking-[1.5px] text-[#837D88] transition-colors duration-300 ease-in-out hover:text-[#2C2830]"
            >
              {item.label}
            </Link>
          ))}
          <Button
            type="button"
            className="cursor-pointer rounded-none border border-[#2C2830] bg-transparent font-[karla] text-[13px] leading-[115%] font-bold tracking-[1.5px] text-[#2C2830] transition-colors duration-300 ease-in-out hover:bg-[#2C2830] hover:text-white"
          >
            VIEW PLANS
          </Button>
        </nav>
        <MobileMenu />
      </Wrapper>
    </header>
  );
};
export default Header;
