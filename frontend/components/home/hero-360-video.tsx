"use client";

type Hero360VideoProps = {
  src?: string;
};

/**
 * Renderiza el activo 360° dentro del contenedor predefinido.
 * Actualmente usa un MP4 alojado en /public/assets/productos/zapatos/360/.
 * Para reemplazarlo basta con pasar otra ruta (idealmente .mp4 o .webm optimizado).
 */
export function Hero360Video({ src = "/assets/productos/zapatos/360/Animación_D_de_Bota.mp4" }: Hero360VideoProps) {
  return (
    <video
      className="h-full w-full rounded-[28px] object-cover"
      src={src}
      playsInline
      autoPlay
      loop
      muted
      aria-label="Recorrido 360° de zapato Meridian Atelier"
    >
      Tu navegador no soporta video en formato MP4.
    </video>
  );
}
