'use client';

import { useEffect, useRef } from 'react';

export default function Stars() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Star properties
        interface Star {
            x: number;
            y: number;
            radius: number;
            vx: number;
            vy: number;
            opacity: number;
            fadeDirection: number;
        }

        interface ShootingStar {
            x: number;
            y: number;
            length: number;
            speed: number;
            opacity: number;
            angle: number;
        }

        const stars: Star[] = [];
        const shootingStars: ShootingStar[] = [];
        const starCount = 150;

        // Create stars
        for (let i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                opacity: Math.random(),
                fadeDirection: Math.random() > 0.5 ? 1 : -1,
            });
        }

        // Create shooting star
        const createShootingStar = () => {
            shootingStars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height * 0.5,
                length: Math.random() * 80 + 40,
                speed: Math.random() * 3 + 2,
                opacity: 1,
                angle: Math.PI / 4,
            });
        };

        // Create shooting stars periodically
        const shootingStarInterval = setInterval(() => {
            if (Math.random() > 0.7) {
                createShootingStar();
            }
        }, 3000);

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw regular stars
            stars.forEach((star) => {
                star.x += star.vx;
                star.y += star.vy;

                if (star.x < 0) star.x = canvas.width;
                if (star.x > canvas.width) star.x = 0;
                if (star.y < 0) star.y = canvas.height;
                if (star.y > canvas.height) star.y = 0;

                star.opacity += star.fadeDirection * 0.01;
                if (star.opacity >= 1) {
                    star.opacity = 1;
                    star.fadeDirection = -1;
                } else if (star.opacity <= 0.2) {
                    star.opacity = 0.2;
                    star.fadeDirection = 1;
                }

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
                ctx.fill();

                if (star.radius > 1) {
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = 'rgba(59, 130, 246, 0.5)';
                } else {
                    ctx.shadowBlur = 0;
                }
            });

            // Draw shooting stars
            shootingStars.forEach((shootingStar, index) => {
                shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
                shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
                shootingStar.opacity -= 0.01;

                const gradient = ctx.createLinearGradient(
                    shootingStar.x,
                    shootingStar.y,
                    shootingStar.x - Math.cos(shootingStar.angle) * shootingStar.length,
                    shootingStar.y - Math.sin(shootingStar.angle) * shootingStar.length
                );
                gradient.addColorStop(0, `rgba(255, 255, 255, ${shootingStar.opacity})`);
                gradient.addColorStop(0.5, `rgba(59, 130, 246, ${shootingStar.opacity * 0.5})`);
                gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

                ctx.strokeStyle = gradient;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(shootingStar.x, shootingStar.y);
                ctx.lineTo(
                    shootingStar.x - Math.cos(shootingStar.angle) * shootingStar.length,
                    shootingStar.y - Math.sin(shootingStar.angle) * shootingStar.length
                );
                ctx.stroke();

                if (
                    shootingStar.opacity <= 0 ||
                    shootingStar.x > canvas.width ||
                    shootingStar.y > canvas.height
                ) {
                    shootingStars.splice(index, 1);
                }
            });

            requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            clearInterval(shootingStarInterval);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 1,
            }}
        />
    );
}
