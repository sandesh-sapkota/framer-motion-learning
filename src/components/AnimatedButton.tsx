"use client";

import { motion } from "motion/react";

const btnVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 2, y: 0, transition: { duration: 0.35 } },
  tap: { scale: 0.77 },
};

export default function AnimatedButton({children}: {children: React.ReactNode}) {
    return(
        <motion.button
        variants={btnVariants}
        initial="hidden"
        animate="visible"
        whileTap="tap"
        className="px-4 py-2 rounded cursor-pointer">
            {children}            
        </motion.button>
    )
}