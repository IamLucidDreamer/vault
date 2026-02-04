import { motion, AnimatePresence } from "framer-motion";
import { X, XCircleIcon } from "@phosphor-icons/react";
import Button from "../atoms/Button";
import { ReactNode, useEffect } from "react";
import Typography from "../atoms/Typography";
import clsx from "clsx";
import Divider from "../atoms/Divider";

interface BottomSheetProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    title?: ReactNode;
    className?: string;
}

export default function BottomSheet({ isOpen, onClose, children, title, className }: BottomSheetProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className={clsx(
                            "fixed bottom-0 left-0 right-0 bg-surface-primary rounded-t-2xl z-[70] max-h-[80vh] overflow-y-auto shadow-xl",
                            className
                        )}
                    >
                        <div className="pb-10">
                            <div className="flex items-center justify-between p-6">
                                {title && title}
                                <Button variant="icon" onClick={onClose} className="ml-auto -mr-2">
                                    <XCircleIcon size={24} weight="light" />
                                </Button>
                            </div>
                            <Divider />
                            <div className="p-4">
                                {children}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
