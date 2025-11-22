import React, { useState, useEffect, useRef } from "react";

const Counter = ({ end, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    const element = countRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let startTime = null;
          const startValue = 0;
          const endValue = end;

          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentCount = Math.floor(
              startValue + easeOutQuart * (endValue - startValue)
            );
            setCount(currentCount);
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);

          if (observerRef.current) observerRef.current.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (element) {
      observerRef.current = observer;
      observer.observe(element);
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [end, duration]);

  return (
    <span ref={countRef}>
      {count}
      {suffix}
    </span>
  );
};

const StatsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-emerald-600 via-sky-700 to-indigo-700 text-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {[
          { value: 2500, suffix: "+", label: "Licenses Issued" },
          { value: 98, suffix: "%", label: "Client Satisfaction" },
          { value: 1200, suffix: "+", label: "Renewals Processed" },
          { value: 500, suffix: "+", label: "Positive Feedbacks" },
        ].map((s, i) => (
          <div
            key={i}
            className="transition transform hover:-translate-y-2 hover:scale-[1.03]"
          >
            <div className="text-5xl font-extrabold mb-2">
              <Counter end={s.value} suffix={s.suffix} duration={2000} />
            </div>
            <p className="text-lg font-medium opacity-90">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;