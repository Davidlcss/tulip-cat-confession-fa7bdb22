import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2025-12-27T00:00:00");

const Counter = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const diff = now.getTime() - TARGET_DATE.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-lg font-body text-muted-foreground">Já se passaram</p>
      <div className="flex gap-4">
        <div className="counter-box">
          <span className="counter-number">{days}</span>
          <span className="counter-label">dias</span>
        </div>
        <div className="counter-box">
          <span className="counter-number">{hours}</span>
          <span className="counter-label">horas</span>
        </div>
        <div className="counter-box">
          <span className="counter-number">{minutes}</span>
          <span className="counter-label">minutos</span>
        </div>
      </div>
      <p className="text-lg font-body text-muted-foreground">desde que te conheci 💜</p>
    </div>
  );
};

export default Counter;
