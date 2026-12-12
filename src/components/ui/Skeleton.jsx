import { cn } from "@/utils/cn";

const Skeleton = ({ className }) => (
  <div className={cn("animate-pulse rounded bg-gray-200", className)} />
);

export default Skeleton;
