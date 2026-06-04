interface CounterInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}

export function CounterInput({ label, value, min, max, onChange }: CounterInputProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray/80">{label}</span>
        <span className="text-sm font-bold text-pulpe w-6 text-right">{value}</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="w-8 h-8 rounded-full bg-lightPrimary/50 text-pulpe font-bold text-lg flex items-center justify-center hover:bg-lightPrimary transition-colors shrink-0"
        >
          −
        </button>
        <div className="relative flex-1 h-2 bg-lightPrimary/40 rounded-full">
          <div
            className="absolute top-0 left-0 h-2 bg-primary rounded-full transition-all"
            style={{ width: `${((value - min) / (max - min)) * 100}%` }}
          />
          <input
            type="range"
            min={min}
            max={max}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="absolute inset-0 w-full opacity-0 cursor-pointer h-2"
          />
        </div>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          className="w-8 h-8 rounded-full bg-lightPrimary/50 text-pulpe font-bold text-lg flex items-center justify-center hover:bg-lightPrimary transition-colors shrink-0"
        >
          +
        </button>
      </div>
      <div className="flex justify-between text-[11px] text-gray/40 px-11">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
