import Image from "next/image";
import Link from "next/link";
import { LuHouse } from "react-icons/lu";
import Container from "../ui/Container";
import ThemeToggle from "../ui/ThemeToggle";

function AuthHeader() {
  return (
    <header className="relative z-20 sm:border-b border-border sm:bg-surface">
      <Container className="flex items-center justify-center sm:justify-between h-16">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="hidden px-4 py-2 sm:text-[13px] sm:flex md:text-[16px] items-center gap-2 border border-primary text-primary rounded-xl hover:bg-primary/10 hover:text-foreground transition-colors"
          >
            <LuHouse />
            بازگشت به صفحه اصلی
          </Link>
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
        </div>

        <Link href="/">
          <Image
            alt="سیروانا - صفحه اصلی"
            src="/images/sirvanaLogo2.png"
            width={150}
            height={50}
            className="bg-linear-to-t from-transparent to-background sm:bg-none w-64 sm:w-44 md:w-54 h-auto"
          />
        </Link>
      </Container>
    </header>
  );
}

export default AuthHeader;
