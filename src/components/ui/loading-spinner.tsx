import { cn } from "@/lib/utils";

const LoadingSpinner = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "h-10 w-10 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent",
        className
      )}
    ></div>
  );
};

export default LoadingSpinner;
