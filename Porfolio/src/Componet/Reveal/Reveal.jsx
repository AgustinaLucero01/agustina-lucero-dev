import React, { useEffect, useRef, useState } from "react";
import "./Reveal.css";

const Reveal = ({ children }) => {
    const [isVisible, setVisible] = useState(false);
    const domRef = useRef();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Si quieres que se repita siempre, deja el setVisible(entry.isIntersecting)
                // Si solo quieres que aparezca una vez, usa: if (entry.isIntersecting) setVisible(true);
                setVisible(entry.isIntersecting);
            },
            { threshold: 0.1 }
        );

        const { current } = domRef;
        if (current) observer.observe(current);

        return () => {
            if (current) observer.unobserve(current);
        };
    }, []);

    return (
        <div
            className={`reveal-container ${isVisible ? "is-visible" : ""}`}
            ref={domRef}
        >
            {children}
        </div>
    );
};

export default Reveal;