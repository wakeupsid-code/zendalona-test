// // src/hooks/useScrollAnimation.js
// import { useEffect, useRef } from "react";

// export const useScrollAnimation = (animationClass = "animate-fade-in-up") => {
//   const ref = useRef(null);

//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           el.classList.add(animationClass);
//           observer.unobserve(el);
//         }
//       },
//       { threshold: 0.2 }
//     );

//     observer.observe(el);

//     return () => observer.disconnect();
//   }, [animationClass]);

//   return ref;
// };

import { useEffect, useRef } from "react";

export const useScrollAnimation = (animationClass = "animate-fade-in-up") => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // start hidden
    el.classList.add("opacity-0", "translate-y-6", "transition-all", "duration-700");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(animationClass);
          el.classList.remove("opacity-0", "translate-y-6");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [animationClass]);

  return ref;
};

