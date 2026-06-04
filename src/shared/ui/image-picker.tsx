import { ImageIcon, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/shared/lib/utils";

interface ImagePickerProps {
	value?: string;
	onChange?: (base64: string) => void;
	disabled?: boolean;
	className?: string;
}

export function ImagePicker({ value, onChange, disabled, className }: ImagePickerProps) {
	const inputRef = useRef<HTMLInputElement>(null);
	const [preview, setPreview] = useState<string>(value || "");

	const handleFile = async (file: File) => {
		if (!file.type.startsWith("image/")) return;
		const base64 = await new Promise<string>((resolve, reject) => {
			const reader = new FileReader();
			reader.readAsDataURL(file);
			reader.onload = () => resolve(reader.result as string);
			reader.onerror = reject;
		});
		setPreview(base64);
		onChange?.(base64);
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) handleFile(file);
	};

	const handleDrop = (e: React.DragEvent) => {
		e.preventDefault();
		const file = e.dataTransfer.files?.[0];
		if (file) handleFile(file);
	};

	const handleClear = (e: React.MouseEvent) => {
		e.stopPropagation();
		setPreview("");
		onChange?.("");
		if (inputRef.current) inputRef.current.value = "";
	};

	return (
		<div
			className={cn(
				"relative flex items-center gap-3 rounded-2xl border-2 border-dashed border-lightPrimary bg-white/80 px-4 py-3 transition-all duration-200",
				!disabled && "cursor-pointer hover:border-primary hover:bg-primary/5",
				disabled && "opacity-50 cursor-not-allowed",
				className,
			)}
			onClick={() => !disabled && inputRef.current?.click()}
			onDrop={!disabled ? handleDrop : undefined}
			onDragOver={!disabled ? (e) => e.preventDefault() : undefined}
		>
			<input
				ref={inputRef}
				type="file"
				accept="image/*"
				className="hidden"
				disabled={disabled}
				onChange={handleChange}
			/>

			{preview ? (
				<>
					<div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-lightPrimary">
						<img src={preview} alt="preview" className="w-full h-full object-cover" />
					</div>
					<span className="flex-1 text-sm font-medium text-gray/70 truncate">
						Изображение выбрано
					</span>
					{!disabled && (
						<button
							type="button"
							onClick={handleClear}
							className="w-6 h-6 flex items-center justify-center rounded-full text-gray/40 hover:text-red-400 hover:bg-red-50 transition-colors"
						>
							<X size={14} />
						</button>
					)}
				</>
			) : (
				<>
					<div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
						<ImageIcon size={18} className="text-primary" />
					</div>
					<div className="flex-1">
						<p className="text-sm font-semibold text-gray/70">Добавить обложку</p>
						<p className="text-xs text-gray/40">PNG, JPG, WebP</p>
					</div>
					<Upload size={16} className="text-primary/60" />
				</>
			)}
		</div>
	);
}
