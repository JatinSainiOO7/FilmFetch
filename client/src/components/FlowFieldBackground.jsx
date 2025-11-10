// import { useEffect, useRef, useMemo } from 'react';
// import p5 from 'p5';

// function FlowFieldBackground() {
//   const canvasRef = useRef(null);
//   const p5Instance = useRef(null);

//   // Memoized configuration for 3D ocean waves
//   const config = useMemo(() => ({
//     cols: 50,
//     rows: 50,
//     scale: 20,
//     waveHeight: 100,
//     // Fractal noise parameters
//     octaves: 4,
//     falloff: 0.5,
//     noiseScale: 0.1,
//     timeScale: 0.03,
//     // Two-color gradient for depth
//     colors: {
//       light: {
//         deep: { r: 0, g: 0, b: 0 },        // Black (deep)
//         shallow: { r: 180, g: 180, b: 180 } // Light Gray (shallow)
//       },
//       dark: {
//         deep: { r: 60, g: 60, b: 60 },      // Dark Gray (deep)
//         shallow: { r: 255, g: 255, b: 255 } // White (shallow)
//       }
//     }
//   }), []);

//   useEffect(() => {
//     const sketch = (p) => {
//       let terrain = [];
//       let flying = 0;
//       let isDark = false;

//       // Pre-processing: Fractal noise function
//       const fractalNoise = (x, y, z) => {
//         let total = 0;
//         let frequency = 1;
//         let amplitude = 1;
//         let maxValue = 0;

//         // Multiple octaves for fractal noise
//         for (let i = 0; i < config.octaves; i++) {
//           total += p.noise(x * frequency, y * frequency, z) * amplitude;
//           maxValue += amplitude;
//           amplitude *= config.falloff;
//           frequency *= 2;
//         }

//         return total / maxValue;
//       };

//       // Pre-processing: Check theme
//       const checkTheme = () => {
//         isDark = document.body.classList.contains('dark-theme');
//       };

//       p.setup = () => {
//         const canvas = p.createCanvas(p.windowWidth, p.windowHeight, p.WEBGL);
//         canvas.parent(canvasRef.current);
        
//         checkTheme();
        
//         // Initialize terrain array
//         terrain = new Array(config.cols);
//         for (let i = 0; i < config.cols; i++) {
//           terrain[i] = new Array(config.rows);
//         }
        
//         // Set noise detail for smoother waves
//         p.noiseDetail(config.octaves, config.falloff);
//       };

//       p.draw = () => {
//         checkTheme();
        
//         // Clear background
//         p.background(isDark ? 0 : 255);
        
//         // Animate wave movement
//         flying -= config.timeScale;
        
//         let yoff = flying;
        
//         // Generate terrain using fractal noise
//         for (let y = 0; y < config.rows; y++) {
//           let xoff = 0;
//           for (let x = 0; x < config.cols; x++) {
//             // Use fractal noise for more complex wave patterns
//             terrain[x][y] = fractalNoise(xoff, yoff, 0) * config.waveHeight;
//             xoff += config.noiseScale;
//           }
//           yoff += config.noiseScale;
//         }

//         // 3D camera setup
//         p.rotateX(p.PI / 3);
//         p.translate(-p.width / 2, -p.height / 2 + 100);
        
//         // Draw the wave mesh
//         for (let y = 0; y < config.rows - 1; y++) {
//           p.beginShape(p.TRIANGLE_STRIP);
          
//           for (let x = 0; x < config.cols; x++) {
//             // Calculate height for color gradient
//             let h1 = terrain[x][y];
//             let h2 = terrain[x][y + 1];
            
//             // Two-color gradient based on height (depth)
//             const colors = isDark ? config.colors.dark : config.colors.light;
            
//             // Map height to color (0 = deep, 1 = shallow)
//             let colorMix1 = p.map(h1, -config.waveHeight, config.waveHeight, 0, 1);
//             let colorMix2 = p.map(h2, -config.waveHeight, config.waveHeight, 0, 1);
            
//             // Interpolate between deep and shallow colors
//             let r1 = p.lerp(colors.deep.r, colors.shallow.r, colorMix1);
//             let g1 = p.lerp(colors.deep.g, colors.shallow.g, colorMix1);
//             let b1 = p.lerp(colors.deep.b, colors.shallow.b, colorMix1);
            
//             let r2 = p.lerp(colors.deep.r, colors.shallow.r, colorMix2);
//             let g2 = p.lerp(colors.deep.g, colors.shallow.g, colorMix2);
//             let b2 = p.lerp(colors.deep.b, colors.shallow.b, colorMix2);
            
//             // First vertex
//             p.fill(r1, g1, b1, 30);
//             p.stroke(r1, g1, b1, 80);
//             p.strokeWeight(0.5);
//             p.vertex(x * config.scale, y * config.scale, h1);
            
//             // Second vertex
//             p.fill(r2, g2, b2, 30);
//             p.stroke(r2, g2, b2, 80);
//             p.vertex(x * config.scale, (y + 1) * config.scale, h2);
//           }
          
//           p.endShape();
//         }
//       };

//       p.windowResized = () => {
//         p.resizeCanvas(p.windowWidth, p.windowHeight);
//       };
//     };

//     p5Instance.current = new p5(sketch);

//     return () => {
//       if (p5Instance.current) {
//         p5Instance.current.remove();
//       }
//     };
//   }, [config]);

//   return (
//     <div 
//       ref={canvasRef} 
//       style={{
//         position: 'fixed',
//         top: 0,
//         left: 0,
//         width: '100%',
//         height: '100%',
//         zIndex: -1,
//         pointerEvents: 'none',
//         willChange: 'transform',
//         transform: 'translateZ(0)' // GPU acceleration
//       }}
//     />
//   );
// }

// export default FlowFieldBackground;

