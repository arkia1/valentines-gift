import Image, { StaticImageData } from "next/image";

interface PhotoCardProps {
  image: string | StaticImageData | null;
}

function PhotoCard({ image }: PhotoCardProps) {
  if (image === null) {
    return (
      <div className="w-full h-full bg-white rounded-lg shadow-lg aspect-square relative">
        <div className="w-full h-full bg-gray-200 rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white rounded-lg shadow-lg aspect-square relative">
      <Image
        src={image}
        alt="Memory"
        fill
        className="object-cover rounded-lg"
        sizes="(max-width: 768px) 50vw, 33vw"
      />
    </div>
  );
}

export default PhotoCard;