import Image from "next/image";

function AuthCard({ title, description, children }) {
  return (
    <section className="flex w-full max-w-lg min-w-0 flex-col gap-6 lg:gap-8 rounded-3xl p-2 sm:p-6 lg:p-8 bg-background/90 lg:border lg:border-primary/40 lg:backdrop-blur-md lg:shadow-[0_0_24px_-12px_var(--primary)]">
      <div className="flex flex-col items-center gap-3 text-center">
        <Image
          src="/images/sirvanaLogo2.png"
          alt="سیروانا"
          width={180}
          height={50}
          className="hidden lg:block w-48 h-auto"
        />

        <h1 className="text-2xl sm:text-3xl font-black text-foreground">
          {title}
        </h1>

        <p className="text-sm text-muted leading-7">{description}</p>
      </div>

      {children}
    </section>
  );
}

export default AuthCard;
