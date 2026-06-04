import { cn } from "@/shared/lib/utils";

interface UserAvatarProps {
  initials: string;
  imageUrl?: string | null;
  size?: "xs" | "sm" | "md" | "lg";
  variant?: "gradient" | "light" | "white";
  className?: string;
}

const sizeMap = {
  xs: "w-6 h-6 text-[10px]",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-16 h-16 text-xl",
};

const variantMap = {
  gradient: "bg-gradient-to-br from-primary to-pulpe text-white",
  light: "bg-lightPrimary/60 text-gray-700",
  white: "bg-white/60 text-gray-800",
};

export function UserAvatar({
  initials,
  imageUrl,
  size = "sm",
  variant = "gradient",
  className,
}: UserAvatarProps) {
  const letters = initials ? initials.slice(0, 2).toUpperCase() : "?";

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={initials}
        className={cn("rounded-full object-cover shrink-0", sizeMap[size], className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center font-bold shrink-0",
        sizeMap[size],
        variantMap[variant],
        className,
      )}
    >
      {letters}
    </div>
  );
}
