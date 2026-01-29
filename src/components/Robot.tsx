"use client";

import React, { useEffect, useState, useRef } from 'react';

interface RobotProps {
    variant?: 'male' | 'female';
    className?: string; // Allow custom positioning classes
}

export default function Robot({ variant = 'male', className = '' }: RobotProps) {
    const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
    const robotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!robotRef.current) return;

            const { left, top, width, height } = robotRef.current.getBoundingClientRect();
            const centerX = left + width / 2;
            const centerY = top + height / 2;

            const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
            const distance = Math.min(
                10,
                Math.hypot(e.clientX - centerX, e.clientY - centerY) / 20
            );

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            setEyePosition({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Variant Colors
    const isFemale = variant === 'female';
    const primaryColor = isFemale ? '#F472B6' : '#60A5FA'; // Pink or Blue
    const secondaryColor = isFemale ? '#DB2777' : '#2563EB'; // Darker Pink or Darker Blue
    const glowColor = isFemale ? 'rgba(244, 114, 182, 0.5)' : 'rgba(96, 165, 250, 0.5)';

    return (
        <div className={`robot-container ${className}`} ref={robotRef} style={isFemale ? { animationDelay: '1s' } : {}}>
            <div className="robot-float" style={isFemale ? { animationDuration: '7s' } : {}}>
                <svg
                    width="180"
                    height="180"
                    viewBox="0 0 200 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    {/* Antennas / Bow */}
                    {isFemale ? (
                        // Bow for Female
                        <g transform="translate(100, 25) rotate(-10)">
                            <path d="M0 0 L-15 -10 L-15 10 Z" fill={primaryColor} />
                            <path d="M0 0 L15 -10 L15 10 Z" fill={primaryColor} />
                            <circle cx="0" cy="0" r="5" fill="#fff" />
                        </g>
                    ) : (
                        // Antenna for Male
                        <>
                            <line x1="100" y1="20" x2="100" y2="50" stroke={primaryColor} strokeWidth="4" />
                            <circle cx="100" cy="20" r="6" fill={secondaryColor} className="robot-light" style={{ fill: secondaryColor }} />
                        </>
                    )}

                    {/* Head */}
                    <rect
                        x="40"
                        y="50"
                        width="120"
                        height="90"
                        rx="20"
                        fill="url(#headGradient)"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="2"
                    />

                    {/* Face Screen */}
                    <rect x="55" y="65" width="90" height="50" rx="10" fill="#1e293b" />

                    {/* Eyes Group - tracked */}
                    <g transform={`translate(${eyePosition.x}, ${eyePosition.y})`}>
                        {/* Left Eye */}
                        <circle cx="75" cy="90" r="12" fill="#000" />
                        <circle cx="75" cy="90" r="6" fill={primaryColor} className="eye-glow" style={{ fill: primaryColor }} />
                        <circle cx="78" cy="87" r="3" fill="white" opacity="0.8" />

                        {/* Right Eye */}
                        <circle cx="125" cy="90" r="12" fill="#000" />
                        <circle cx="125" cy="90" r="6" fill={primaryColor} className="eye-glow" style={{ fill: primaryColor }} />
                        <circle cx="128" cy="87" r="3" fill="white" opacity="0.8" />

                        {/* Female Eyelashes */}
                        {isFemale && (
                            <>
                                <path d="M63 85 L58 80 M75 78 L75 72 M87 85 L92 80" stroke="#fff" strokeWidth="2" />
                                <path d="M113 85 L108 80 M125 78 L125 72 M137 85 L142 80" stroke="#fff" strokeWidth="2" />
                            </>
                        )}
                    </g>

                    {/* Mouth */}
                    <path
                        d="M85 130 Q100 135 115 130"
                        stroke="rgba(255,255,255,0.5)"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />

                    {/* Body */}
                    <path
                        d="M70 145 H130 L140 190 H60 L70 145Z"
                        fill="url(#bodyGradient)"
                    />

                    {/* Defs */}
                    <defs>
                        <linearGradient id="headGradient" x1="40" y1="50" x2="160" y2="140" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#475569" />
                            <stop offset="1" stopColor="#1e293b" />
                        </linearGradient>
                        <linearGradient id="bodyGradient" x1="60" y1="145" x2="140" y2="190" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#334155" />
                            <stop offset="1" stopColor="#0f172a" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Glow behind */}
                <div
                    className="robot-glow-bg"
                    style={{
                        background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`
                    }}
                ></div>
            </div>
        </div>
    );
}
