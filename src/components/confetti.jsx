"use client";
import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function ConfettiEffect() {
  useEffect(() => {
    const createBurst = (x, y, angleStart, angleEnd) => {
      confetti({
        particleCount: 220, // reduced by 20% from 400
        startVelocity: 100 + Math.random() * 50, // sharper, faster pop
        spread: 140, // even wider conical spread
        angle: Math.random() * (angleEnd - angleStart) + angleStart,
        origin: { x, y },
        gravity: 1.2, // gentle silky flow
        ticks: 250, // longer for smooth descent
        scalar: 0.8 + Math.random() * 0.5, // thinner, varied particle size
        shapes: ["circle", "square", "triangle"], // sharper feel
        drift: 0.3,
        // colors: ["#ff0000", "#ff7b00", "#000000", "#21fa00", "#4B0082", "#1100fa", "#1100fa", "#ff0090"], // Achariyan glittery colors
       colors:["#000000", "#ffffff"],
        zIndex: 9999,
      });
    };

    const topLeftOrigin = { x: -0.05, y: -0.05 };
    const topRightOrigin = { x: 1.05, y: -0.05 };

    // Rapid bursts for elite feel
    const interval = setInterval(() => {
      createBurst(topLeftOrigin.x, topLeftOrigin.y, 20, 70);
      createBurst(topRightOrigin.x, topRightOrigin.y, 110, 160);
    }, 180); // slightly faster for more juicy effect

    // Stop after 1.2 seconds
    setTimeout(() => clearInterval(interval), 600);
  }, []);

  return null;
}



// "use client";
// import { useEffect } from "react";
// import confetti from "canvas-confetti";

// export default function ConfettiEffect() {
//   useEffect(() => {
//     // Custom shapes
//     const diamondShape = confetti.shapeFromPath({
//       path: "M10 0 L20 10 L10 20 L0 10 Z", // diamond (rhombus)
//     });

//     const arrowShape = confetti.shapeFromPath({
//       path: "M0 8 L12 8 L12 4 L20 10 L12 16 L12 12 L0 12 Z", // arrow ➤
//     });

//     const createKatanaBurst = (x, y, angleStart, angleEnd) => {
//       confetti({
//         particleCount: 200,
//         startVelocity: 160,
//         spread: 90,
//         angle: Math.random() * (angleEnd - angleStart) + angleStart,
//         origin: { x, y },
//         gravity: 2,
//         ticks: 200,
//         scalar: 1.2,
//         shapes: [diamondShape, arrowShape], // 💎 ➤ shapes
//         colors: [
//           "#FF0000", // blood red
//           "#000000", // deep black
//           "#ffffff"
//         ],
//         zIndex: 9999,
//       });
//     };

//     const origins = [
//       { x: -0.05, y: -0.05, start: 20, end: 70 },
//       { x: 1.05, y: -0.05, start: 110, end: 160 },
//       { x: 0.5, y: -0.05, start: 70, end: 110 },
//     ];

//     const interval = setInterval(() => {
//       origins.forEach(origin => {
//         createKatanaBurst(origin.x, origin.y, origin.start, origin.end);
//       });
//     }, 150);

//     const timeout = setTimeout(() => clearInterval(interval), 900); // 2 sec only

//     return () => {
//       clearInterval(interval);
//       clearTimeout(timeout);
//     };
//   }, []);

//   return null;
// }
