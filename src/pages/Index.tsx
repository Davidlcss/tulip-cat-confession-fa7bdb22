import { useState } from "react"; // rebuild trigger
import { motion, AnimatePresence } from "framer-motion";
import FloatingHearts from "@/components/FloatingHearts";
import FallingPetals from "@/components/FallingPetals";
import WalkingCats from "@/components/WalkingCats";
import Counter from "@/components/Counter";
import SurpriseCard from "@/components/SurpriseCard";
import AudioPlayer from "@/components/AudioPlayer";

const Index = () => {
  const [opened, setOpened] = useState(false);

  return (
    <div className="min-h-screen romantic-gradient relative overflow-x-hidden">
      <FloatingHearts />
      <FallingPetals />
      <WalkingCats />

      <AnimatePresence mode="wait">
        {!opened ?
        <motion.div
          key="landing"
          className="flex flex-col items-center justify-center min-h-screen gap-8 px-4 relative z-20"
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.5 }}>
          
            <motion.h1
            className="text-4xl md:text-6xl font-display text-foreground text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}>
            
              Eu fiz algo especial para você 🌷
            </motion.h1>
            <motion.button
            className="btn-romantic text-xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
            onClick={() => setOpened(true)}>
            
              Abrir ❤️
            </motion.button>
          </motion.div> :

        <motion.div
          key="content"
          className="relative z-20 flex flex-col items-center gap-12 py-16 px-4 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}>
          
            {/* Photo */}
            <div className="romantic-card p-3 w-64 h-64 md:w-80 md:h-80 flex items-center justify-center overflow-hidden">
              <img

              alt="Nossa foto"
              className="w-full h-full object-cover rounded-lg" src="/lovable-uploads/de8d5d3e-63b2-4dab-a76d-e661c3c2adc2.jpg" />
            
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
                Oi, meu bem. Queria falar como você foi importante para mim desde o dia que nos conhecemos e é até hoje, e vai continuar sendo para sempre.
                <br />
                Não tem um dia que eu não pense em você, não tem um dia que eu não escolha amar e ficar com você. Não existe maior prazer no mundo do que passar qualquer segundo contigo, é a melhor parte do meu dia, sabia? Fiz esse site para eternizar, até porque vai ficar no ar para sempre. Você é especial e merece todo o amor do mundo. Estou tentando fazer isso porque você merece. Eu não vejo a hora do momento em que vamos estar juntos, ter a liberdade de nos vermos sempre, morarmos juntos e dormirmos juntos, fazer tudo, mas sempre ao seu lado, porque tudo ao seu lado é incrível.
                <br /><br />
                Quero agradecer por tudo. Apesar das discussões, fique sabendo que você me faz muito feliz e eu espero que esteja te fazendo feliz também, porque sua felicidade é importante. Tudo que eu mais quero é ver esse seu sorriso lindo todos os dias. Seu sorriso ganha o meu dia. Você é a mulher da minha vida e a mulher que escolhi para a minha vida, coloque isso na sua cabeça. Não importa o tempo que passe, é você que eu quero.
                <br /><br />
                Saiba que eu admiro muito você. Você é inteligente, linda, divertida, cuidadosa, fofa nos seus momentos, né? Mas, bom, eu poderia passar o texto todo falando das suas qualidades. Eu amo tudo sobre você. Que isso aqui seja eterno e que eu seja eterno na sua mente e no seu coração. Eu te amo, minha princesa! ❤️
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
              title="Spotify Player" />
            
            </div>

            {/* Audio player */}
            <AudioPlayer />

            {/* Surprise */}
            <SurpriseCard />

            <p className="text-muted-foreground text-sm pb-8">feito com 💜 para você</p>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

};

export default Index;