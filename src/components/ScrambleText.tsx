"use client";

import React, { useState, useEffect } from 'react';

interface ScrambleTextProps {
    children: string;
    className?: string;
}

export default function ScrambleText({ children, className = '' }: ScrambleTextProps) {
    const [displayText, setDisplayText] = useState(children);
    const [isScrambling, setIsScrambling] = useState(false);

    const chars = '!<>-_\\/[]{}—=+*^?#________';

    const scramble = () => {
        if (isScrambling) return;

        setIsScrambling(true);
        let iteration = 0;
        const originalText = children;

        const interval = setInterval(() => {
            setDisplayText(
                originalText
                    .split('')
                    .map((char, index) => {
                        if (index < iteration) {
                            return originalText[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('')
            );

            if (iteration >= originalText.length) {
                clearInterval(interval);
                setIsScrambling(false);
            }

            iteration += 1 / 3;
        }, 30);
    };

    return (
        <span
            className={className}
            onMouseEnter={scramble}
            style={{ display: 'inline-block' }}
        >
            {displayText}
        </span>
    );
}
