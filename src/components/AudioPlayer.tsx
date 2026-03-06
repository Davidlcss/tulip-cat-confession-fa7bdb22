import { useState, useRef, useEffect } from "react";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => setDuration(audio.duration);
    const onEnd = () => setPlaying(false);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnd);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) { audio.pause(); } else { audio.play(); }
    setPlaying(!playing);
  };

  const rewind = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5);
    }
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Number(e.target.value);
    }
  };

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="romantic-card p-5 w-full max-w-md flex flex-col items-center gap-3">
      <audio ref={audioRef} src="/audio-message.ogg" preload="metadata" />
      <p className="font-display text-foreground text-lg">Minha mensagem para você 🎤</p>
      <div className="flex items-center gap-4">
        <button onClick={rewind} className="text-2xl hover:scale-110 transition-transform" aria-label="Voltar 5s">
          ⏪
        </button>
        <button onClick={toggle} className="btn-romantic w-12 h-12 flex items-center justify-center text-2xl rounded-full p-0" aria-label={playing ? "Pausar" : "Play"}>
          {playing ? "⏸" : "▶️"}
        </button>
      </div>
      <input
        type="range"
        min={0}
        max={duration || 0}
        value={currentTime}
        onChange={seek}
        className="w-full accent-primary"
      />
      <div className="flex justify-between w-full text-xs text-muted-foreground">
        <span>{fmt(currentTime)}</span>
        <span>{fmt(duration)}</span>
      </div>
    </div>
  );
};

export default AudioPlayer;
