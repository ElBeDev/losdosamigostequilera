import { IMAGES, type ImageName, type Lang } from "@/content/site";

type Props = {
  name: ImageName;
  lang: Lang;
  /** Ancho mostrado en escritorio y tablet. */
  sizes?: string;
  /**
   * Ancho declarado en teléfono (hasta 640px). Por defecto 60vw: en pantallas
   * de 3x eso hace que el navegador elija la versión de 800px (2x reales) en
   * lugar de la de 1600px, que pesa unas tres veces más y no se nota mejor.
   */
  mobile?: string;
  /** Miniatura: agrega la versión de 480px (solo para fotos que se muestran chicas). */
  thumb?: boolean;
  className?: string;
  priority?: boolean;
  /** Decorativa: alt vacío. */
  decorative?: boolean;
};

/** Imagen del negocio en varios tamaños WebP y con dimensiones fijas (sin saltos de layout). */
export default function Pic({ name, lang, sizes = "100vw", mobile = "60vw", thumb, className, priority, decorative }: Props) {
  const img = IMAGES[name];
  // Los tamaños chicos limitan el lado más largo, así que el ancho real
  // depende de si la foto es horizontal o vertical.
  const long = Math.max(img.w, img.h);
  const wSm = Math.round((img.w * Math.min(800, long)) / long);
  const wXs = Math.round((img.w * Math.min(480, long)) / long);
  return (
    <img
      className={className}
      src={`/img/${name}.webp`}
      srcSet={`${thumb ? `/img/${name}-xs.webp ${wXs}w, ` : ""}/img/${name}-sm.webp ${wSm}w, /img/${name}.webp ${img.w}w`}
      sizes={`(max-width: 640px) ${mobile}, ${sizes}`}
      width={img.w}
      height={img.h}
      alt={decorative ? "" : img[lang]}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
