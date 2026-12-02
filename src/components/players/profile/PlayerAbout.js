import { LuUserRound } from "react-icons/lu";
import PlayerProfileCard from "./PlayerProfileCard";

function PlayerAbout({ bio }) {
  return (
    <PlayerProfileCard title="درباره بازیکن" icon={LuUserRound}>
      <p className="whitespace-pre-wrap wrap-break-word text-sm leading-8 text-muted">
        {bio || "این بازیکن هنوز توضیحاتی درباره خود ثبت نکرده است."}
      </p>
    </PlayerProfileCard>
  );
}

export default PlayerAbout;
