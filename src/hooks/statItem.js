import React, { useRef, useState, useEffect } from "react";

/* ── Counter hook ── */
function useCounter(target, isVisible) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    const duration = 2800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(current));
    }, 8);
    return () => clearInterval(timer);
  }, [isVisible, target]);
  return count;
}
export function StatItem({ target, label }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const count = useCounter(target, visible);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.8 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl font-bold text-white mb-2">{count}+</div>
      <div className="text-sm text-gray-300 font-medium">{label}</div>
    </div>
  );
}
