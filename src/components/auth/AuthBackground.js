import { getImageProps } from "next/image";

function AuthBackground() {
  const { props: desktop } = getImageProps({
    src: "/images/auth/AuthBanner.png",
    alt: "",
    width: 1672,
    height: 941,
    sizes: "100vw",
  });

  const { props: mobile } = getImageProps({
    src: "/images/auth/AuthBannerMobile.png",
    alt: "",
    width: 941,
    height: 1672,
    sizes: "100vw",
  });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <picture>
        <source
          media="(min-width: 1024px)"
          srcSet={desktop.srcSet}
          sizes={desktop.sizes}
        />

        <img
          alt=""
          {...mobile}
          className="absolute inset-0 h-full w-full object-cover object-top lg:object-center"
          loading="eager"
          fetchPriority="high"
        />
      </picture>

      <div className="absolute inset-0 bg-linear-to-b from-transparent to-background lg:bg-linear-to-b lg:from-transparent lg:to-background/70" />

      <div className="absolute inset-0 hidden lg:block bg-linear-to-t from-black/80 via-transparent to-transparent from-0% via-55%" />
    </div>
  );
}

export default AuthBackground;
