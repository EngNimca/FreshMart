import Image from "next/image";
import { FiImage } from "react-icons/fi";

import { getLocalImage } from "@/lib/images";

interface MediaProps {
  src: string;
  alt: string;
  sizes?: string;
  eager?: boolean;
}

export default function Media({
  src,
  alt,
  sizes = "100vw",
  eager = false,
}: MediaProps) {
  const image = getLocalImage(src);

  if (!image) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-mint">
        <FiImage
          size={48}
          className="text-primary"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <Image
      src={image}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className="object-cover"
    />
  );
}