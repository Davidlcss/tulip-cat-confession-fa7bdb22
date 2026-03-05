import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingHearts from "@/components/FloatingHearts";
import FallingPetals from "@/components/FallingPetals";
import WalkingCats from "@/components/WalkingCats";
import Counter from "@/components/Counter";
import SurpriseCard from "@/components/SurpriseCard";

const Index = () => {
  const [opened, setOpened] = useState(false);

  return (
    <div className="min-h-screen romantic-gradient relative overflow-x-hidden">
      <FloatingHearts />
      <FallingPetals />
      <WalkingCats />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="landing"
            className="flex flex-col items-center justify-center min-h-screen gap-8 px-4 relative z-20"
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1
              className="text-4xl md:text-6xl font-display text-foreground text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Eu fiz algo especial para você 🌷
            </motion.h1>
            <motion.button
              className="btn-romantic text-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring" }}
              onClick={() => setOpened(true)}
            >
              Abrir ❤️
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            className="relative z-20 flex flex-col items-center gap-12 py-16 px-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Photo */}
            <div className="romantic-card p-3 w-64 h-64 md:w-80 md:h-80 flex items-center justify-center overflow-hidden">
              <img
                src="/placeholder.svg"
                alt="Nossa foto"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Romantic text */}
            <div className="text-center space-y-2">
              <p className="text-lg md:text-xl font-body text-foreground leading-relaxed">
                Desde o dia <strong>27 de dezembro de 2025</strong>
                <br />
                minha vida ficou mais bonita.
              </p>
              <p className="text-lg md:text-xl font-body text-foreground leading-relaxed">
                Assim como as tulipas que você gosta,
                <br />
                você trouxe mais cor para meus dias. 🌷
              </p>
              <p className="text-lg md:text-xl font-body text-foreground leading-relaxed">
                E assim como os gatos que você ama,
                <br />
                você trouxe leveza e carinho para minha vida. 🐱
              </p>
            </div>

            {/* Counter */}
            <Counter />

            {/* Spotify */}
            <div className="w-full max-w-md">
              <iframe
                style={{ borderRadius: "12px" }}
                src="https://open.spotify.com/embed/track/6zMXPo9fLkvGjyQ3PihLTQ?utm_source=generator"
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Spotify Player"
              />
            </div>

            {/* Audio button */}
            <button
              className="btn-surprise text-lg"
              onClick={() => {
                const audio = new Audio("/audio-message.mp3");
                audio.play().catch(() => alert("Adicione o arquivo de áudio em public/audio-message.mp3"));
              }}
            >
              Ouvir minha mensagem 🎤
            </button>

            {/* Surprise */}
            <SurpriseCard />

            <p className="text-muted-foreground text-sm pb-8">feito com 💜 para você</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
