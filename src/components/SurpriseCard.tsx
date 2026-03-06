import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SurpriseCard = () => {
  const [open, setOpen] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleAnswer = () => {
    setAnswered(true);
    const newBursts = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
    }));
    setBursts(newBursts);
    setTimeout(() => setBursts([]), 3000);
  };

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} className="btn-surprise text-lg">
          Tenho uma pergunta para você 💜
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !answered && setOpen(false)}
          >
            <motion.div
              className="romantic-card p-8 max-w-sm w-full text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {!answered ? (
                <>
                  <h2 className="text-3xl font-display text-foreground mb-6">
                    Você quer ser minha eterna namorada? 🌷
                  </h2>
                  <div className="flex gap-4 justify-center">
                    <button onClick={handleAnswer} className="btn-romantic text-base">
                      Sim 💜
                    </button>
                    <button onClick={handleAnswer} className="btn-surprise text-base">
                      Sim 🌷
                    </button>
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <h2 className="text-3xl font-display text-foreground mb-4">
                    Eu sabia que você diria sim ❤️
                  </h2>
                  <button
                    onClick={() => { setOpen(false); setAnswered(false); }}
                    className="btn-surprise text-base"
                  >
                    Fechar 💜
                  </button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Heart bursts */}
      <div className="fixed inset-0 pointer-events-none z-[60]">
        {bursts.map((b) => (
          <span
            key={b.id}
            className="absolute text-2xl"
            style={{
              left: b.x,
              top: b.y,
              animation: `heart-burst 2s ease-out forwards`,
            }}
          >
            {["💜", "❤️", "🌷", "💕"][b.id % 4]}
          </span>
        ))}
      </div>
    </>
  );
};

export default SurpriseCard;
