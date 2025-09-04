// components/Card.tsx
"use client";

import { motion } from "framer-motion";

// const cardVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
//   hover: { scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.15)" },
//   exit: { opacity: 0, y: -30, transition: { duration: 0.3 } },
// };

export default function Card({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.div
      className="p-4 rounded-xl shadow-md cursor-pointer bg-amber-200"
      whileHover={{ scale: 1.15, boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 1, type: "tween", ease: "easeInOut" } }}
      exit={{ opacity: 0 }}
    >
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}
