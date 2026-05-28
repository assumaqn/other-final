import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slogan = [
  "Your Next Favorite Book Starts Here",
  "Every Great Story Starts Here",
  "Where Your Next Favorite Story Begins",
  "Find Your Next Favorite Read",
  "Books You’ll Love, Starting Here",
  "Start Your Next Reading Obsession",
  "Meet Your Next Unexpected Favorite Read",
  "Where Readers Find Their Next Obsession",
  "Curated Reads for Your Next Favorite Story",
  "Open a Book, Open a New World",
];

function Slogan() {
  const [currSlogan, setCurrSlogan] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrSlogan((prev) => (prev + 1) % slogan.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute left-[25%] top-5 flex h-[15%] w-[50%] items-center justify-center overflow-hidden rounded-lg border-l border-amber-400 bg-green-950 text-xl font-bold italic text-neutral-50">
      <AnimatePresence mode="wait">
        <motion.p
          key={currSlogan}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.5 }}
        >
          {slogan[currSlogan]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default Slogan;
