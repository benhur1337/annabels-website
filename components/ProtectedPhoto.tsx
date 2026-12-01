import Image, { type ImageProps } from "next/image";

export function ProtectedPhoto({ alt, ...props }: ImageProps) {
  return (
    <span className={props.fill ? "protected-photo protected-photo-fill" : "protected-photo"}>
      <Image {...props} alt={alt} draggable={false} />
      <canvas className="photo-overlay" width={1} height={1} aria-hidden="true" />
    </span>
  );
}
