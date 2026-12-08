import Link from "next/link";

import { LuPlus, LuShield, LuUsers } from "react-icons/lu";

import Container from "../ui/Container";

function TeamsHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-e-10 top-1/2 -z-10 -translate-y-1/2 text-primary/5"
      >
        <LuShield className="size-80 lg:size-110" />
      </div>

      <Container className="flex min-h-64 flex-col justify-center gap-5 py-10 lg:min-h-80">
        <div className="flex w-fit items-center gap-2 rounded-lg border border-primary/20 bg-primary/10 px-3 py-2 text-xs font-medium text-primary">
          <LuUsers className="size-4" />
          جامعه تیم‌های سیروانا
        </div>

        <h1 className="text-2xl font-black leading-relaxed sm:text-3xl lg:text-4xl">
          تیم‌های دوتا ۲
        </h1>

        <p className="max-w-xl text-sm leading-8 text-muted lg:text-base">
          تیم‌های فعال جامعه دوتا ۲ ایران را پیدا کنید، با بازیکنان حرفه‌ای آشنا
          شوید و تیم خودتان را بسازید.
        </p>

        <Link
          href="/teams/create"
          prefetch={false}
          className="flex h-12 w-fit items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          <LuPlus className="size-5" />
          ساخت تیم جدید
        </Link>
      </Container>
    </section>
  );
}

export default TeamsHero;
