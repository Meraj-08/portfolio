import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type NeumorphButtonProps = {
  children: ReactNode;
  className?: string;
};

const NeumorphButton = ({ children, className }: NeumorphButtonProps) => {
  return (
    <div
      className={cn(
        "glass-control relative flex w-max items-center justify-center rounded-2xl",
      )}
    >
      <div className={cn("flex items-center justify-center p-0", className)}>
        {children}
      </div>
    </div>
  );
};

export default NeumorphButton;

