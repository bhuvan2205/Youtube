import { cn } from "@/utils/cn";

const IconButton = ({ label, className, children, ...props }) => (
  <button
    type="button"
    aria-label={label}
    className={cn(
      "inline-flex size-10 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-gray-100 active:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
      className,
    )}
    {...props}
  >
    {children}
  </button>
);

export default IconButton;
