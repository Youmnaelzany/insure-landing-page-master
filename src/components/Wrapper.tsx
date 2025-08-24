import { cn } from "../lib/utils";

const Wrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "mx-auto px-6 sm:max-w-xl sm:px-8 md:max-w-2xl md:px-10 lg:max-w-3xl lg:px-12 xl:max-w-7xl xl:px-16",
        className
      )}
    >
      {children}
    </div>
  );
};
export default Wrapper;
