import { useEffect, useRef, useState } from "react";

export default function ScrollReveal({
  as: Element = "div",
  children,
  className = "",
  delay = 0,
  direction = "up",
}) {
  const elementRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const baseClasses = "transition-[opacity,transform] duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none";
  let transformClasses = visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0";
  
  if (direction === "right-to-left") {
    transformClasses = visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0";
  } else if (direction === "left-to-right") {
    transformClasses = visible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0";
  } else if (direction === "up") {
    transformClasses = visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0";
  }

  return (
    <Element
      ref={elementRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${baseClasses} ${transformClasses} ${className}`}
    >
      {children}
    </Element>
  );
}
