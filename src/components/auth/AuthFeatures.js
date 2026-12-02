import { FaUsers } from "react-icons/fa";
import { GiTrophyCup } from "react-icons/gi";
import { SiDota2 } from "react-icons/si";

const features = [
  {
    id: 1,
    title: "جامعه تخصصی Dota 2",
    description: "محلی برای ارتباط، رقابت و پیشرفت",
    icon: SiDota2,
    color: "text-primary",
    background: "bg-primary/10",
  },
  {
    id: 2,
    title: "پیدا کردن هم‌تیمی",
    description: "هم‌تیمی مناسب با نقش و رنک دلخواه",
    icon: FaUsers,
    color: "text-blue-400",
    background: "bg-blue-500/10",
  },
  {
    id: 3,
    title: "شرکت در مسابقات",
    description: "رقابت در تورنمنت‌های آنلاین و داخلی",
    icon: GiTrophyCup,
    color: "text-amber-400",
    background: "bg-amber-500/10",
  },
];

function AuthFeatures() {
  return (
    <div className="hidden lg:flex w-full max-w-md flex-col gap-5 rounded-2xl  from-black/70 to-transparent p-5">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl xl:text-3xl font-black text-white">
          به سیروانا خوش آمدید
        </h2>

        <p className="text-sm xl:text-base text-white/70">
          جامعه تخصصی بازیکنان Dota 2 در ایران
        </p>
      </div>
      {features.map((item) => {
        const Icon = item.icon;

        return (
          <div key={item.id} className="flex items-center gap-4">
            <div
              className={`flex items-center justify-center
              size-12 xl:size-14 shrink-0 rounded-xl
              ${item.background}`}
            >
              <Icon
                className={`size-6 xl:size-7 ${item.color}`}
                aria-hidden="true"
              />
            </div>

            <div className="flex min-w-0 flex-col gap-1">
              <h2 className="text-base xl:text-lg font-bold text-white">
                {item.title}
              </h2>

              <p className="text-sm text-white/70">{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default AuthFeatures;
