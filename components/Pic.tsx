import { IMAGES, type ImageName, type Lang } from "@/content/site";

type Props = {
  name: ImageName;
  lang: Lang;
  sizes?: string;
  className?: string;
  priority?: boolean;
  /** Decorativa: alt vacío. */
  decorative?: boolean;
};

/** Imagen del negocio con dos tamaños WebP y dimensiones fijas (sin saltos de layout). */
export default function Pic({ name, lang, sizes = "100vw", className, priority, decorative }: Props) {
  const img = IMAGES[name];
  return (
    <img
      className={className}
      src={`/img/${name}.webp`}
      srcSet={`/img/${name}-sm.webp 800w, /img/${name}.webp 1600w`}
      sizes={sizes}
      width={img.w}
      height={img.h}
      alt={decorative ? "" : img[lang]}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
