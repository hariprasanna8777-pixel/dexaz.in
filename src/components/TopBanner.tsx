import { useState } from "react";
import { X, Hash } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TopBanner = () => {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          className="bg-blue-600 py-4 px-4 flex items-center justify-center gap-4 relative"
        >
          <Hash className="w-5 h-5 text-white" />
          <p className="text-base text-white font-medium">
            🎉 Join our community and be part of India's largest student tech network!
          </p>
          <a
            href="https://chat.whatsapp.com/JeBgATNu18H0NqFwl46Zez"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-4 py-1.5 rounded-full bg-white text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors duration-300"
          >
            Join Now →
          </a>
          <button
            onClick={() => setVisible(false)}
            className="absolute right-4 text-white/80 hover:text-white transition-colors"
            aria-label="Close banner"
          >
            <X className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TopBanner;
