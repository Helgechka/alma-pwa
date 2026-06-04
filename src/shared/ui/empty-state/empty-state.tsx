import { cn } from "@/shared/lib/utils";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: string | ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16 px-4 text-center", className)}>
      {icon && (
        <div className="text-6xl mb-4">{icon}</div>
      )}
      <h2 className="text-xl font-bold text-gray-800 mb-2">{title}</h2>
      {description && (
        <p className="text-sm text-gray/60 max-w-xs mb-6">{description}</p>
      )}
      {action}
    </div>
  );
}
