import { cn } from "@/lib/utils";
import { Coins } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="p-1.5 bg-primary rounded-lg">
        <Coins className="h-6 w-6 text-primary-foreground" />
      </div>
      <h1 className="text-xl font-bold text-primary">Khalisonga</h1>
    </div>
  );
}
