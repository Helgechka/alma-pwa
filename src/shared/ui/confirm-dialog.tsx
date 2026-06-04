import { AnimatePresence, motion } from "motion/react";
import { Button } from "./button";

interface ConfirmDialogProps {
	open: boolean;
	title: string;
	message?: string;
	confirmLabel?: string;
	cancelLabel?: string;
	danger?: boolean;
	onConfirm: () => void;
	onCancel: () => void;
}

export function ConfirmDialog({
	open,
	title,
	message,
	confirmLabel = "Подтвердить",
	cancelLabel = "Отмена",
	danger = false,
	onConfirm,
	onCancel,
}: ConfirmDialogProps) {
	return (
		<AnimatePresence>
			{open && (
				<motion.div
					className="fixed inset-0 z-50 flex items-center justify-center px-4"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.15 }}
				>
					<div
						className="absolute inset-0 bg-black/40 backdrop-blur-sm"
						onClick={onCancel}
					/>
					<motion.div
						className="relative w-full max-w-sm bg-white rounded-3xl p-6 border border-gray-100 flex flex-col gap-4"
						initial={{ scale: 0.92, y: 16 }}
						animate={{ scale: 1, y: 0 }}
						exit={{ scale: 0.92, y: 16 }}
						transition={{ duration: 0.18, type: "spring", stiffness: 400, damping: 28 }}
					>
						<h2 className="text-lg font-bold text-gray-800">{title}</h2>
						{message && <p className="text-sm text-gray/70">{message}</p>}
						<div className="flex gap-3 justify-end mt-2">
							<Button variant="outline" size="sm" onClick={onCancel}>
								{cancelLabel}
							</Button>
							<button
								type="button"
								onClick={onConfirm}
								className={[
									"px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 active:scale-95",
									danger
										? "bg-red-500 text-white hover:bg-red-600"
										: "bg-primary text-white hover:bg-pulpe",
								].join(" ")}
							>
								{confirmLabel}
							</button>
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
