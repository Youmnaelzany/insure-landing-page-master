import Image from "next/image";
import Link from "next/link";

import { SquareMenu } from "lucide-react";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import { navLinkS } from "./Header";
import { Button } from "./ui/button";

const MobileMenu = () => {
  return (
    <div className="lg:hidden">
      <Sheet>
        <SheetTrigger>
          <SquareMenu className="size-8 text-[#2C2830]" />
        </SheetTrigger>
        <SheetContent
          side="right"
          className="relative h-auto w-full bg-[#2C2830] p-0"
        >
          <nav className="flex flex-col items-center justify-center gap-6 px-6 py-16 text-center">
            {navLinkS.map(item => (
              <Link
                key={item.label}
                href={item.link}
                className="cursor-pointer font-[karla] text-[20px] leading-[200%] font-bold tracking-[1.5px] text-white transition-colors duration-300 ease-in-out hover:text-[#C396C6]"
              >
                {item.label}
              </Link>
            ))}
            <Button
              type="button"
              size="lg"
              className="cursor-pointer rounded-none border border-white bg-transparent font-[karla] text-[20px] leading-[200%] font-bold tracking-[1.5px] text-white transition-colors duration-300 ease-in-out hover:bg-white hover:text-[#2C2830]"
            >
              VIEW PLANS
            </Button>
          </nav>
          <Image
            src="/bg-pattern-mobile-nav.svg"
            alt="Pattern"
            className="h-auto w-full"
            width={375}
            height={218}
            priority
          />
        </SheetContent>
      </Sheet>
    </div>
  );
};
export default MobileMenu;
