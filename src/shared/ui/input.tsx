import { cn } from "@/shared/lib/utils";
import * as React from "react";

interface InputProps extends React.ComponentProps<"input"> {
	onImageLoad?: (base64: string) => void;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
	({ className, type, onImageLoad, ...props }, ref) => {
		const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
			if (type === "file" && onImageLoad) {
				const file = e.target.files?.[0];
				if (file?.type.startsWith("image/")) {
					const base64 = await new Promise<string>((resolve, reject) => {
						const reader = new FileReader();
						reader.readAsDataURL(file);
						reader.onload = () => resolve(reader.result as string);
						reader.onerror = (error) => reject(error);
					});
					onImageLoad(base64);
				}
			}

			if (props.onChange) {
				props.onChange(e);
			}
		};

		return (
			<input
				type={type}
				className={cn(
					"cursor-pointer rounded-2xl w-full border-2 text-[16px] font-medium bg-white px-[20px] py-[12px] placeholder:text-gray/60 border-lightPrimary outline-none focus:border-primary focus:bg-white transition-all duration-200 disabled:border-gray/30 disabled:text-gray/50 disabled:cursor-not-allowed",
					className,
				)}
				ref={ref}
				onChange={handleChange}
				{...props}
			/>
		);
	},
);
Input.displayName = "Input";

export { Input };
