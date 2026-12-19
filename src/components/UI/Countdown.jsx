import React, { useEffect, useState } from "react";

function formatTimeLeft(expiryDate) {
  const diff = expiryDate - Date.now();
  if (diff <= 0) {
    return null;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${hours}h ${minutes}m ${seconds}s`;
}

const Countdown = ({ expiryDate }) => {
  const [timeLeft, setTimeLeft] = useState(() =>
    expiryDate ? formatTimeLeft(expiryDate) : null
  );

  useEffect(() => {
    if (!expiryDate) {
      setTimeLeft(null);
      return;
    }

    setTimeLeft(formatTimeLeft(expiryDate));

    const timer = setInterval(() => {
      const next = formatTimeLeft(expiryDate);
      setTimeLeft(next);
      if (!next) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [expiryDate]);

  if (!timeLeft) {
    return null;
  }

  return <div className="de_countdown">{timeLeft}</div>;
};

export default Countdown;
