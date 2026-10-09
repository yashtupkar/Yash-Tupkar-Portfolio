import { useEffect, useRef, useState, Children, isValidElement, cloneElement } from "react";

export default function WordReveal({
  children,
  as: Element = "div",
  className = "",
  delayOffset = 0,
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
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  let wordIndex = 0;

  const wrapWords = (nodes) => {
    return Children.map(nodes, (child) => {
      if (typeof child === "string" || typeof child === "number") {
        return child.toString().split(/(\s+)/).map((word, i) => {
          if (!word.trim()) {
            return word;
          }
          const currentIdx = wordIndex++;
          return (
            <span
              key={`${currentIdx}-${i}`}
              className={`inline-block transition-[opacity,transform] duration-500 ease-out ${
                visible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
              }`}
              style={{ transitionDelay: `${delayOffset + currentIdx * 75}ms` }}
            >
              {word}
            </span>
          );
        });
      }
      if (isValidElement(child)) {
        if (child.type === "br") {
          return child;
        }
        const currentIdx = wordIndex++;
        return (
          <span
            key={`el-${currentIdx}`}
            className={`inline-block transition-[opacity,transform] duration-500 ease-out ${
              visible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
            }`}
            style={{ transitionDelay: `${delayOffset + currentIdx * 75}ms` }}
          >
            {child}
          </span>
        );
      }
      return child;
    });
  };

  return (
    <Element ref={elementRef} className={className}>
      {wrapWords(children)}
    </Element>
  );
}
