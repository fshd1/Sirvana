import Link from "next/link";
import { LuArrowLeft, LuNewspaper } from "react-icons/lu";

import { mockNews, mockNewsNow } from "../data/MockNews";
import Card from "../ui/Card";
import LatestNewsCard from "./LatestNewsCard";

function LatestNews() {
  return (
    <Card className="flex h-full flex-col gap-4">
      {/* Section title */}
      <div className="flex items-center gap-2">
        <LuNewspaper className="size-6 text-primary" aria-hidden="true" />

        <h2 className="text-base md:text-lg font-bold">آخرین اخبار</h2>
      </div>

      {/* News list */}
      <div className="flex flex-1 flex-col gap-3">
        {mockNews.map((news) => (
          <LatestNewsCard key={news.id} news={news} now={mockNewsNow} />
        ))}
      </div>

      {/* View all news */}
      <Link
        href="/news"
        prefetch={false}
        className="flex items-center justify-center gap-2 rounded-xl border border-primary px-4 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
      >
        مشاهده همه اخبار
        <LuArrowLeft className="size-4" aria-hidden="true" />
      </Link>
    </Card>
  );
}

export default LatestNews;
