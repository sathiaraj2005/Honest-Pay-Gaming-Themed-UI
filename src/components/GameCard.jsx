import React, { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function GameCard({ game, isFlipped, onFlip }) {
  const navigate = useNavigate();
  const cardRef = useRef(null);

  useEffect(() => {
    // when open, ensure it's scrolled into view on small screens
    if (isFlipped && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [isFlipped]);

  return (
    <div className="card-3d flex justify-center">
      <AnimatePresence initial={false}>
        <motion.div
          ref={cardRef}
          layout
          initial={false}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.9, 0.2, 1] }}
          whileHover={{ translateY: -6, scale: 1.02 }} // stronger lift for "cake" effect
          className="relative w-full h-full rounded-md bg-white/60 backdrop-blur-sm border border-white/20 cursor-pointer transform-gpu shadow-xl"
          style={{ transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d" }}
        >
          {/* FRONT */}
          <div
            className="card-face absolute inset-0 rounded-xl overflow-hidden bg-white flex flex-col"
            style={{ transform: "rotateY(0deg)", backfaceVisibility: "hidden" }}
          >

            <div className="relative flex-[7] overflow-hidden group">
              <img
                src={game.image}
                alt={game.title}
                className="w-full h-full object-cover object-center transition-transform duration-[2000ms] ease-[cubic-bezier(0.25,0.1,0.3,1)] group-hover:scale-[1.04]"
                loading="lazy"
                draggable={false}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-3 text-xs text-white leading-relaxed">{game.blurb}</div>
              </div>
              {/* Category pill */}
              <div className="absolute left-3 top-3 bg-white/25 backdrop-blur-sm px-2 py-1 rounded-sm text-xs font-semibold">
                {game.category}
              </div>
            </div>

            {/* DETAILS */}
            <div className="flex-[3] p-4 flex flex-col justify-between gap-2">
              <div className="space-y-1">
                <h2 className="bebas-title text-3xl text-white tracking-wide">
                  {game.title}
                </h2>
                <p className="text-sm text-gray-500 leading-relaxed">{game.blurb}</p>
              </div>

              {/* Bottom actions */}
              <div className="flex items-center justify-between mt-2">
                <div className="text-sm space-y-1">
                  <div className="font-medium">Fee: <span className="text-gray-800">₹{game.fee}</span></div>
                  <div className="text-xs text-gray-400">{game.players} • {game.format}</div>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  <button
                    onClick={e => { e.stopPropagation(); onFlip(game.id); }}
                    aria-pressed={isFlipped}
                    className="w-10 h-10 rounded-full bg-white/80 border border-gray-200 flex items-center justify-center shadow-sm hover:shadow-md transition-all"
                    title="More info"
                  >
                    <Info size={16} />
                  </button>

                  <button
                    onClick={e => { e.stopPropagation(); navigate(`/register/${game.id}`, { state: { game } }); }}
                    className="px-3 py-2 rounded-md bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 text-white font-semibold shadow hover:scale-105 transition-transform"
                    title="Book / Register"
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-2 text-sm font-bold text-indigo-600">{game.prize}</div>
            </div>
          </div>

          {/* BACK */}
          <div
            className="card-face absolute inset-0 rounded-xl bg-gradient-to-b from-gray-900 to-gray-800 text-white p-4 flex flex-col"
            style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden", pointerEvents: isFlipped ? "auto" : "none" }}
          >

            {/* back content */}
          </div>
        </motion.div>

      </AnimatePresence>
    </div>
  );
}
