import Image, { StaticImageData } from "next/image";

interface ReasonCardProps {
  reason: {
    title: string;
    description: string;
    image: string | StaticImageData;
    number: number;
    highlight: string;
  };
}

const ReasonCard = ({ reason }: ReasonCardProps) => {
  return (
    <div className="relative bg-white dark:bg-[#1a1a1a] rounded-[2rem] p-6 md:p-8 shadow-card shadow-glow border border-white/5 flex flex-col items-center text-center max-w-md w-full">
      {/* Polaroid Photo Section */}
      <div className="relative w-full aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden mb-8 shadow-inner border-8 border-white dark:border-gray-200 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
        <Image
          src={reason.image}
          alt="Couple memory"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
        />
        {/* Tape effect */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/30 backdrop-blur-sm rotate-1 shadow-sm z-10"></div>
      </div>

      {/* Content Section */}
      <div className="space-y-4 px-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
          Reason #{reason.number}
        </div>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900 dark:text-white leading-tight">
          Because you make me <span className="text-primary">{reason.highlight}</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-300 font-light leading-relaxed text-base md:text-lg">
          {reason.description}
        </p>
      </div>
    </div>
  );
};

export default ReasonCard;
