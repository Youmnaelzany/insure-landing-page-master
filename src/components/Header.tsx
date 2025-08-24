import Image from "next/image";
import Link from "next/link";

import Wrapper from "./Wrapper";

const Header = () => {
  return (
    <header className="w-full bg-white">
      <Wrapper>
        <Link href="/">
          <Image src="/logo.svg" alt="Logo" width={112} height={18} />
        </Link>
      </Wrapper>
    </header>
  );
};
export default Header;
