import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { images } from "@/data/images";

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  imageId: keyof typeof images | string;
  alt: string;
  className?: string;
}

export function ThemedImage({ imageId, alt, className = "", ...props }: ImageProps) {
  const [error, setError] = useState(false);
  const imageRecord = imageId in images ? images[imageId as keyof typeof images] : null;

  if (error || !imageRecord) {
    return (
      <div className={`bg-[#0A1628] flex items-center justify-center ${className}`}>
        <ImageIcon className="text-[#0B7C86] w-12 h-12 opacity-50" />
      </div>
    );
  }

  return (
    <img
      src={imageRecord.path}
      alt={alt || imageRecord.alt}
      onError={() => setError(true)}
      className={`object-cover ${className}`}
      {...props}
    />
  );
}
