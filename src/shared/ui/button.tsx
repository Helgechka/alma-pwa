import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/shared/lib/utils";

const buttonVariants = cva(
	"inline-flex px-[32px] py-[13px] rounded-full items-center justify-center text-[16px] font-semibold transition-all duration-200 active:scale-95 select-none",
	{
		variants: {
			variant: {
				default:
					"bg-primary text-white hover:bg-pulpe active:bg-pulpe",
				destructive:
					"bg-red-500 text-white hover:bg-red-600",
				outline:
					"border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-white",
				secondary:
					"bg-lightPrimary/60 text-pulpe hover:bg-lightPrimary/90",
				ghost: "hover:bg-primary/10 text-primary",
				link: "text-primary underline-offset-4 hover:underline p-0",
			},
			size: {
				default: "",
				sm: "px-[20px] py-[8px] text-[14px]",
				lg: "px-[48px] py-[16px] text-[18px]",
				icon: "h-10 w-10 p-0",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	({ className, variant, size, asChild = false, ...props }, ref) => {
		const Comp = asChild ? Slot : "button";
		return (
			<Comp
				className={cn(buttonVariants({ variant, size, className }))}
				ref={ref}
				{...props}
			/>
		);
	},
);
Button.displayName = "Button";

export { Button, buttonVariants };
