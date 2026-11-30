import { getImageProps } from "next/image";

function BannerContent() {
  const { props: desktop } = getImageProps({
    src: "/images/Banner2.png",
    alt: "",
    width: 1774,
    height: 887,
    sizes: "100vw",
  });

  const { props: mobile } = getImageProps({
    src: "/images/BannerMobile.png",
    alt: "",
    width: 1101,
    height: 1376,
    sizes: "100vw",
  });

  return (
    <div className="absolute inset-0">
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet={desktop.srcSet}
          sizes={desktop.sizes}
        />

        <img
          alt=""
          {...mobile}
          className="absolute inset-0 h-full w-full object-cover object-top"
          loading="eager"
          fetchPriority="high"
        />
      </picture>

      <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/60 to-background from-20% via-55% to-100% md:via-transparent md:via-44% pointer-events-none" />
    </div>
  );
}

export default BannerContent;
