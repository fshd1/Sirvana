import Image from "next/image";
import Link from "next/link";

import { LuMegaphone, LuPlus } from "react-icons/lu";

import Container from "../ui/Container";

function PostsHero() {
  return (
    <section
      className="relative isolate min-h-64
    overflow-hidden lg:min-h-80"
    >
      <Image
        src="/images/posts/posts-banner.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-left"
      />

      <div
        className="absolute inset-0 -z-10
      bg-linear-to-l from-black/90 via-black/60
      to-black/10"
      />

      <div
        className="absolute inset-0 -z-10
      bg-linear-to-t from-background to-transparent"
      />

      <Container
        className="flex min-h-64 flex-col
      justify-center gap-5 py-10 lg:min-h-80"
      >
        <div
          className="flex w-fit items-center gap-2
        rounded-full border border-white/15
        bg-black/30 px-4 py-2 text-xs text-white"
        >
          <LuMegaphone className="size-4" />
          مرکز آگهی‌های سیروانا
        </div>

        <h1
          className="text-2xl font-black
        text-white sm:text-3xl lg:text-4xl"
        >
          فرصت‌های جدید برای همکاری
        </h1>

        <p
          className="max-w-xl text-sm leading-8
        text-white/75 lg:text-base"
        >
          تیم مورد علاقه‌ات را پیدا کن، بازیکنان جدید جذب کن و مسیر رقابتی خودت
          را بساز.
        </p>

        <Link
          href="/posts/create"
          prefetch={false}
          className="flex h-12 w-fit items-center
          justify-center gap-2 rounded-xl bg-primary
          px-6 text-sm font-bold text-white
          transition-colors hover:bg-primary-hover"
        >
          <LuPlus className="size-5" />
          ثبت آگهی جدید
        </Link>
      </Container>
    </section>
  );
}

export default PostsHero;
