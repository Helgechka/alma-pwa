import { cn } from "@/shared/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { type ReactNode, useState } from "react";

interface TabElement {
	element?: ReactNode;
	title: string;
}

interface TabsPropsBase {
	elements: Array<TabElement>;
	className?: string;
}

type TabsProps = TabsPropsBase &
	(
		| {
			isSwitchOnly?: false;
			selectedIndex?: never;
			onTabChange?: () => void;
			animated: boolean;
		}
		| {
			isSwitchOnly: true;
			selectedIndex: number;
			onTabChange: (index?: number) => void;
			animated: boolean;
		}
	);

function Tabs({
	elements,
	isSwitchOnly = false,
	selectedIndex = 0,
	animated = false,
	onTabChange,
}: TabsProps) {
	const [internalSelected, setInternalSelected] = useState(0);
	const selectedInd = isSwitchOnly ? selectedIndex : internalSelected;

	const handleChange = (index: number) => {
		if (isSwitchOnly) {
			onTabChange?.(index);
		} else {
			if (onTabChange) onTabChange();
			setInternalSelected(index);
		}
	};

	return (
		<>
			<div className="w-full flex gap-1 p-1 bg-lightPrimary/30 rounded-2xl mb-4">
				{elements.map((elem, ind) => (
					<button
						type="button"
						key={`tab-${elem.title}`}
						onClick={() => handleChange(ind)}
						className={cn(
							"flex-1 py-2.5 px-4 rounded-xl text-[15px] font-semibold transition-all duration-200",
							ind === selectedInd
								? "bg-white text-pulpe"
								: "text-gray/60 hover:text-gray/80",
						)}
					>
						{elem.title}
					</button>
				))}
			</div>

			{!isSwitchOnly && (
				animated ?
					<AnimatePresence mode="wait">
						<motion.div
							initial={{ opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -8 }}
							transition={{ duration: 0.18 }}
							key={`tab-content-${selectedInd}`}
						>
							{elements[selectedInd].element}
						</motion.div>
					</AnimatePresence>
					:
					<div>
						{elements[selectedInd].element}
					</div>
			)}
		</>
	);
}

export default Tabs;
