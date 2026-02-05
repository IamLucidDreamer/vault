"use client";

import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { ReactNode } from "react";

interface AnimatedTextProps {
    children: ReactNode;
    className?: string;
}

export default function AnimatedText({ children, className }: AnimatedTextProps) {
    return (
        <span className={clsx("relative overflow-hidden inline-flex", className)}>
            {/* Invisible spacer to maintain width/height based on content */}
            <span className="invisible">{children}</span>
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={String(children)}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.8 }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    {children}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}
