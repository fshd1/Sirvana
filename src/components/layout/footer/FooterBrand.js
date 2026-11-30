import Image from "next/image";
import Link from "next/link";

function FooterBrand() {
  return (
    <div className="flex flex-col items-start gap-4">
      <Link href="/">
        <Image
          src="/images/sirvanaLogo2.png"
          alt="سیروانا"
          width={180}
          height={50}
          className="h-auto"
        />
      </Link>

      <p className="max-w-sm text-sm leading-7 text-muted">
        سیروانا، جامعه تخصصی بازیکنان ایرانی Dota 2؛ جایی برای پیدا کردن
        هم‌تیمی، رقابت و پیشرفت در کنار یکدیگر.
      </p>
    </div>
  );
}

export default FooterBrand;
