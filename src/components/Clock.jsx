import { useEffect, useState } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <h4 className="mt-4">เวลาปัจจุบัน: {time.toLocaleTimeString()}</h4>;
}

export default Clock;