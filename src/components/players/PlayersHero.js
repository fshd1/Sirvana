import Image from "next/image";
import { LuUsers } from "react-icons/lu";
import Container from "../ui/Container";

function PlayersHero() {
  return (
    <section className="relative isolate overflow-hidden min-h-56 lg:min-h-64 flex items-center">
      <Image
        src="/images/players/playersBanner.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        loading="eager"
        fetchPriority="high"
      />

      <div className="absolute inset-0 bg-linear-to-l from-black/90 via-black/60 to-transparent" />

      <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />

      <Container className="relative z-10 flex flex-col gap-4 py-10">
        <div className="flex items-center gap-3">
          <LuUsers
            className="size-8 md:size-10 text-primary shrink-0"
            aria-hidden="true"
          />

          <h1 className="text-2xl md:text-4xl font-black text-white">
            جستجوی بازیکنان
          </h1>
        </div>

        <p className="max-w-lg text-sm md:text-base leading-7 text-white/80">
          بازیکن مورد نظر خود را بر اساس نقش، رتبه و زمان بازی پیدا کنید و تیم
          قدرتمند خود را بسازید.
        </p>
      </Container>
    </section>
  );
}

export default PlayersHero;
