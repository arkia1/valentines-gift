interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar = ({ current, total }: ProgressBarProps) => {
  const percentage = ((current + 1) / total) * 100;

  return (
    <div className="flex flex-col items-center gap-2 w-full max-w-xs">
      <div className="flex justify-between w-full text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-white/40">
        <span>Start</span>
        <span className="text-primary">{current + 1} of {total}</span>
        <span>End</span>
      </div>
      <div className="h-2 w-full bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
        <div 
          className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(238,43,91,0.7)] relative overflow-hidden transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute inset-0 bg-white/20 w-full animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
