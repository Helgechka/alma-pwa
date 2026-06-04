import { useEditorStore } from "@/pages/edit-world/model/world-editor-store";
import { cn } from "../lib/utils";

function SwitchButton({ isChecked: initialChecked }: { isChecked: boolean }) {
  const { setIsPublic } = useEditorStore();

  return (
    <button
      type="button"
      onClick={() => setIsPublic(!initialChecked)}
      className={cn(
        "relative h-7 w-14 rounded-full transition-colors duration-200 shrink-0",
        initialChecked ? "bg-primary" : "bg-lightPrimary/60"
      )}
    >
      <div
        className={cn(
          "absolute top-0.5 h-6 w-6 rounded-full bg-white transition-all duration-200",
          initialChecked ? "left-[calc(100%-26px)]" : "left-0.5"
        )}
      />
    </button>
  );
}

export default SwitchButton;
