import Image from "next/image";
import { SiDota2 } from "react-icons/si";

import PlayerProfileCard from "./PlayerProfileCard";

function PlayerFavoriteHeroes({ heroes = [] }) {
  return (
    <PlayerProfileCard title="هیروهای مورد علاقه" icon={SiDota2}>
      {heroes.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {heroes.map((hero) => (
            <div
              key={hero.id}
              className="group relative isolate aspect-4/3 overflow-hidden rounded-xl border border-border"
            >
              <Image
                src={hero.image}
                alt={hero.name}
                fill
                sizes="(min-width: 1024px) 20vw, 45vw"
                className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />

              <span
                dir="ltr"
                className="absolute inset-x-0 bottom-0 p-2 text-center text-xs font-bold text-white sm:text-sm"
              >
                {hero.name}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">
          هنوز هیروی مورد علاقه‌ای ثبت نشده است.
        </p>
      )}
    </PlayerProfileCard>
  );
}

export default PlayerFavoriteHeroes;
