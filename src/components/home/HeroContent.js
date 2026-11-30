import Link from "next/link";
import { FaUsers } from "react-icons/fa";
import { IoPlayOutline } from "react-icons/io5";

function HeroContent() {
  return (
    <div className="relative z-10 flex w-full flex-col items-center gap-3 text-center md:items-start md:gap-4 md:text-start md:max-w-[48%] lg:max-w-xl">
      <h1 className="text-3xl font-black text-white md:text-5xl lg:text-6xl">
        سیروانا
      </h1>

      <h2 className="text-lg font-bold text-white md:text-2xl lg:text-3xl">
        جامعه تخصصی بازیکنان <span className="text-primary">Dota 2</span>
      </h2>

      <p className="text-sm leading-6 text-white/80 md:text-base md:leading-8">
        پیدا کردن هم‌تیمی، ثبت آگهی، شرکت در مسابقات و ارتباط با بازیکنان
        ایرانی، همه در یکجا
      </p>

      <div className="flex w-full max-w-xs flex-col gap-2 lg:w-auto lg:max-w-full lg:flex-row lg:flex-wrap lg:gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-medium text-white transition-colors hover:bg-primary-hover md:h-12"
        >
          <FaUsers aria-hidden="true" />
          همین حالا شروع کنید
        </Link>

        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-primary px-6 font-medium text-primary transition-colors hover:bg-primary/10 md:h-12"
        >
          <IoPlayOutline aria-hidden="true" />
          معرفی سیروانا
        </Link>
      </div>
    </div>
  );
}

export default HeroContent;
