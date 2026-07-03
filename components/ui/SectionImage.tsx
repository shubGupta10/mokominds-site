import Image from "next/image";
import { cn } from "@/lib/utils";

interface SectionImageProps {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  aspectRatio?: string; 
  className?: string; 
  imageClassName?: string;
  priority?: boolean;
}

export function SectionImage({
  src,
  alt,
  width,
  height,
  aspectRatio = "aspect-[4/3]",
  className,
  imageClassName,
  priority = false
}: SectionImageProps) {
  const isExternal = src.startsWith("http");

  const style = {
    ...(width ? { width } : {}),
    ...(height ? { height } : {}),
  };


  const wrapperClasses = cn(
    "relative w-full overflow-hidden rounded-xl shadow-sm",
    !width && !height && aspectRatio,
    className
  );

  return (
    <div className={wrapperClasses} style={style}>
      {isExternal ? (
        <img
          src={src}
          alt={alt}
          className={cn("w-full h-full object-cover", imageClassName)}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={cn("object-cover", imageClassName)}
        />
      )}
    </div>
  );
}
