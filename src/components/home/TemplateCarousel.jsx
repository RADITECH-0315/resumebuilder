// src/components/home/TemplateCarousel.jsx
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import REGISTRY from "../../components/preview/registry";

/**
 * A4 size (210mm x 297mm) ≈ 794 x 1122 px at 96 DPI.
 * We render the full A4 but scale it down and absolutely position it
 * inside a fixed-height wrapper so the card height matches content.
 */
const A4W = 794;
const A4H = 1122;
const SCALE = 0.33;              // ~370px tall previews (1122 * 0.33 ≈ 370)
const CARD_H = Math.round(A4H * SCALE);   // 370
const CARD_W = Math.round(A4W * SCALE);   // 262

export default function TemplateCarousel({ data }) {
  const navigate = useNavigate();
  const items = REGISTRY.slice(0, 10); // trim for speed

  return (
    <div className="mt-16">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Explore templates</h3>
        <button
          onClick={() => navigate("/templates")}
          className="text-sm px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          View all
        </button>
      </div>

      <motion.div
        className="flex gap-6 overflow-x-auto pb-3"
        drag="x"
        dragConstraints={{ left: -300, right: 300 }}
      >
        {items.map((t) => {
          const Cmp = t.component;
          return (
            <motion.button
              key={t.id}
              whileHover={{ y: -6 }}
              className="shrink-0 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm"
              onClick={() => navigate(`/preview/${t.id}`)}
              title={`Preview ${t.name}`}
            >
              <div className="p-3">
                {/* Fixed-size wrapper controls the card height */}
                <div
                  className="relative overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white"
                  style={{ width: CARD_W, height: CARD_H }}
                >
                  {/* Full A4 rendered, but absolutely positioned & scaled */}
                  <div
                    className="absolute top-0 left-0 origin-top-left"
                    style={{
                      transform: `scale(${SCALE})`,
                      width: `${A4W}px`,
                      height: `${A4H}px`,
                      pointerEvents: "none",
                    }}
                  >
                    <Cmp data={data} {...(t.props || {})} />
                  </div>
                </div>
              </div>
              <div className="px-4 pb-4 text-left">
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-neutral-500">Click to preview</p>
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
