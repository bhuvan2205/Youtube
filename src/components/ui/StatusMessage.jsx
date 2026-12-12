import { cn } from "@/utils/cn";

const StatusMessage = ({ tone = "muted", children }) => (
  <p
    role={tone === "error" ? "alert" : undefined}
    className={cn(
      "py-10 text-center text-sm",
      tone === "error" ? "text-red-600" : "text-gray-600",
    )}
  >
    {children}
  </p>
);

export default StatusMessage;
