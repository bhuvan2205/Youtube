import { cn } from "@/utils/cn";

const sizes = {
  sm: "size-9 text-sm",
  md: "size-10 text-base",
};

const Avatar = ({ name = "", size = "md", className }) => (
  <div
    aria-hidden="true"
    className={cn(
      "flex shrink-0 items-center justify-center rounded-full bg-gray-200 font-medium text-gray-700",
      sizes[size],
      className,
    )}
  >
    {name.charAt(0).toUpperCase() || "?"}
  </div>
);

export default Avatar;
