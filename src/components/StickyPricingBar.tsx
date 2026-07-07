"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";

export function StickyPricingBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pricingEl = document.getElementById("pricing");
      if (!pricingEl) return;
      const rect = pricingEl.getBoundingClientRect();
      setVisible(window.scrollY > 400 && rect.top > window.innerHeight * 0.5);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-4 backdrop-blur-xl sm:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-heading">DIY Plan</p>
              <p className="text-xs text-primary">₹199/month · Get started</p>
            </div>
            <GlowButton href="#pricing" size="sm">
              View Plans
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </GlowButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
