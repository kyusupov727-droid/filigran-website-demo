import React, { useEffect } from "react";

/**
 * Красный мягкий курсор с плавным свечением (без хвоста)
 * - работает поверх всего сайта
 * - адаптируется к движению мыши
 */
const CustomCursor: React.FC = () => {
  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.style.position = "fixed";
    cursor.style.top = "0";
    cursor.style.left = "0";
    cursor.style.width = "20px"; // диаметр
    cursor.style.height = "20px";
    cursor.style.borderRadius = "50%";
    cursor.style.background = "rgba(239,68,68,0.9)"; // яркий красный центр
    cursor.style.boxShadow = "0 0 40px 15px rgba(239,68,68,0.25)"; // мягкое свечение
    cursor.style.pointerEvents = "none";
    cursor.style.transform = "translate(-50%, -50%)";
    cursor.style.transition = "transform 0.15s ease-out, width 0.15s, height 0.15s, box-shadow 0.2s";
    cursor.style.zIndex = "9999";
    document.body.appendChild(cursor);

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;

    const move = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animate = () => {
      x += (targetX - x) * 0.15;
      y += (targetY - y) * 0.15;
      cursor.style.transform = `translate(${x - 10}px, ${y - 10}px)`; // центрирование

      requestAnimationFrame(animate);
    };

    const click = () => {
      cursor.style.width = "28px";
      cursor.style.height = "28px";
      cursor.style.boxShadow = "0 0 50px 20px rgba(239,68,68,0.35)";
      setTimeout(() => {
        cursor.style.width = "20px";
        cursor.style.height = "20px";
        cursor.style.boxShadow = "0 0 40px 15px rgba(239,68,68,0.25)";
      }, 150);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("click", click);
    requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("click", click);
      cursor.remove();
    };
  }, []);

  return null;
};

export default CustomCursor;
