"use client";

import React, { useState, useEffect } from "react";

const Typewriter = ({
    words,
    typingSpeed = 150,
    deletingSpeed = 100,
    delay = 2000,
}: {
    words: string[];
    typingSpeed?: number;
    deletingSpeed?: number;
    delay?: number;
}) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);
    const [blink, setBlink] = useState(true);

    // Blinking cursor effect
    useEffect(() => {
        const timeout2 = setInterval(() => {
            setBlink((prev) => !prev);
        }, 500);
        return () => clearInterval(timeout2);
    }, []);

    // Typing logic
    useEffect(() => {
        if (index === words.length) return; // Finished one loop, typically we want infinite, so wrap index

        if (subIndex === words[index].length + 1 && !reverse) {
            setTimeout(() => setReverse(true), delay);
            return;
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, reverse ? deletingSpeed : typingSpeed);

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse, words, typingSpeed, deletingSpeed, delay]);

    return (
        <span className="typewriter-text">
            {words[index].substring(0, subIndex)}
            <span className={`cursor ${blink ? "blink" : ""}`}>|</span>
            <style jsx>{`
        .cursor {
          display: inline-block;
          margin-left: 2px;
          color: var(--color-primary);
          font-weight: 400;
        }
        .cursor.blink {
          opacity: 1;
        }
        .cursor:not(.blink) {
          opacity: 0;
        }
      `}</style>
        </span>
    );
};

export default Typewriter;
