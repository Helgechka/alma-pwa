import { cn } from "@/shared/lib/utils";

interface SwitchButtonProps {
  isChecked: boolean;
  onChange: (value: boolean) => void;
  className?: string;
}

function SwitchButton({ isChecked, onChange, className }: SwitchButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(!isChecked)}
      className={cn(
        "relative h-7 w-14 rounded-full transition-colors duration-200 shrink-0",
        isChecked ? "bg-primary" : "bg-lightPrimary/60",
        className
      )}
    >
      <div
        className={cn(
          "absolute top-0.5 h-6 w-6 rounded-full bg-white transition-all duration-200",
          isChecked ? "left-[calc(100%-26px)]" : "left-0.5"
        )}
      />
    </button>
  );
}

export default SwitchButton;
