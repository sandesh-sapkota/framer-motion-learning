"use client";

import { useState } from "react";
import AnimatedButton from "@/components/AnimatedButton";
import Card from "@/components/Card";
import { motion, AnimatePresence } from "framer-motion";

const Homepage = () => {
  const [showCards, setShowCards] = useState(true);

  return (
    <div className="flex justify-center items-center flex-col gap-7 mb-3 h-screen">
      <p className="text-3xl font-bold text-center p-2 bg-gradient-to-r from-cyan-500 to-blue-500">
        Home Page: Framer Motion Animations Demo !!!
      </p>

      {/* Animated Button */}
      <AnimatedButton>
        <span className="font-bold text-2xl text-orange-500 bg-green-500 p-7 rounded">
          Click Me
        </span>
      </AnimatedButton>

      {/* Toggle Cards Button */}
      <button
        onClick={() => setShowCards(!showCards)}
        className="px-6 py-2 bg-blue-500 text-white rounded-lg font-semibold"
      >
        {showCards ? "Hide Cards" : "Show Cards"}
      </button>

      {/* AnimatePresence wraps the conditional content */}
      <AnimatePresence mode="sync">
        {showCards && (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Card title="Card 1" description="This is the first card." />
            <Card title="Card 2" description="This is the second card." />
            <Card title="Card 3" description="This is the third card." />
          </motion.div>
        )}
      </AnimatePresence>

      {/* A simple motion div */}
      <motion.div
        className="bg-amber-200 rounded-xl shadow-md cursor-pointer w-50 h-40 p-10"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span>Hi It's me Sandy. Greetings to Everyone!!!</span>
      </motion.div>
    </div>
  );
};

export default Homepage;
