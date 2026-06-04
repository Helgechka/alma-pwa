import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  bottomSheet?: boolean;
}

const sizeMap = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

export function Modal({ open, onClose, children, size = "sm", bottomSheet = false }: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`fixed inset-0 z-50 flex ${bottomSheet ? "items-end sm:items-center" : "items-center"} justify-center px-0 sm:px-4`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            className={`relative w-full ${sizeMap[size]} ${bottomSheet ? "rounded-t-[28px] sm:rounded-[28px]" : "rounded-3xl"} bg-white border border-gray-100 p-6`}
            initial={bottomSheet ? { y: 40, opacity: 0 } : { scale: 0.92, y: 16, opacity: 0 }}
            animate={bottomSheet ? { y: 0, opacity: 1 } : { scale: 1, y: 0, opacity: 1 }}
            exit={bottomSheet ? { y: 40, opacity: 0 } : { scale: 0.92, y: 16, opacity: 0 }}
            transition={{ duration: 0.18, type: "spring", stiffness: 400, damping: 28 }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
