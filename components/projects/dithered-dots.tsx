"use client";

import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

interface DitheredDotsProps {
    squareSize?: number;
    gridGap?: number;
    flickerChance?: number;
    flickerSpeed?: number;
    color?: string;
    height?: number;
    width?: number;
    className?: string;
    maxOpacity?: number;
    threshold?: number;
    colorNum?: number;
    pixelSize?: number;
}

const vertexShaderSource = `
    attribute vec2 position;
    attribute vec2 uv;
    varying vec2 vUv;
    
    void main() {
        vUv = uv;
        gl_Position = vec4(position, 0.0, 1.0);
    }
`;

const fragmentShaderSource = `
    precision highp float;
    
    varying vec2 vUv;
    uniform vec2 resolution;
    uniform vec3 color;
    uniform float maxOpacity;
    uniform float time;
    uniform float flickerChance;
    uniform float flickerSpeed;
    uniform float colorNum;
    uniform float pixelSize;
    
    // Bayer matrix values pre-calculated
    float getBayerValue(float x, float y) {
        float value = 0.0;
        if (x == 0.0) {
            if (y == 0.0) value = 0.0;
            else if (y == 1.0) value = 12.0;
            else if (y == 2.0) value = 3.0;
            else if (y == 3.0) value = 15.0;
        } else if (x == 1.0) {
            if (y == 0.0) value = 8.0;
            else if (y == 1.0) value = 4.0;
            else if (y == 2.0) value = 11.0;
            else if (y == 3.0) value = 7.0;
        } else if (x == 2.0) {
            if (y == 0.0) value = 2.0;
            else if (y == 1.0) value = 14.0;
            else if (y == 2.0) value = 1.0;
            else if (y == 3.0) value = 13.0;
        } else if (x == 3.0) {
            if (y == 0.0) value = 10.0;
            else if (y == 1.0) value = 6.0;
            else if (y == 2.0) value = 9.0;
            else if (y == 3.0) value = 5.0;
        }
        return value / 16.0;
    }
    
    float rand(vec2 co) {
        return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453);
    }
    
    vec3 dither(vec2 uv, vec3 color) {
        vec2 pixelCoord = floor(uv * resolution / pixelSize);
        float x = mod(pixelCoord.x, 4.0);
        float y = mod(pixelCoord.y, 4.0);
        float threshold = getBayerValue(x, y) - 0.25;
        
        vec3 result = color + vec3(threshold);
        result = floor(result * (colorNum - 1.0) + 0.5) / (colorNum - 1.0);
        
        // Apply flicker effect with controlled speed
        float slowedTime = time * flickerSpeed;
        float r = rand(uv + floor(slowedTime));
        if (r < flickerChance) {
            result *= rand(uv + floor(slowedTime * 2.0));
        }
        
        return result * maxOpacity;
    }
    
    void main() {
        vec2 normalizedPixelSize = vec2(pixelSize) / resolution;
        vec2 uvPixel = normalizedPixelSize * floor(vUv / normalizedPixelSize);
        
        vec3 ditherColor = dither(uvPixel, color);
        gl_FragColor = vec4(ditherColor, 1.0);
    }
`;

const DitheredDots: React.FC<DitheredDotsProps> = ({
    squareSize = 2,
    gridGap = 4,
    flickerChance = 0.4,
    flickerSpeed = 0.5,
    color = "rgb(0, 0, 0)",
    height = 6,
    width,
    className,
    maxOpacity = 0.3,
    colorNum = 4.0,
    pixelSize = 2.0,
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const glRef = useRef<WebGLRenderingContext | null>(null);
    const programRef = useRef<WebGLProgram | null>(null);
    const [isInView, setIsInView] = useState(false);
    const [containerWidth, setContainerWidth] = useState(0);

    const memoizedColor = useMemo(() => {
        const toRGB = (color: string): [number, number, number] => {
            if (typeof window === "undefined") return [0, 0, 0];
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = 1;
            const ctx = canvas.getContext("2d");
            if (!ctx) return [1, 0, 0];
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 1, 1);
            const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data);
            return [r / 255, g / 255, b / 255];
        };
        return toRGB(color);
    }, [color]);

    const createShader = useCallback((gl: WebGLRenderingContext, type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.error(gl.getShaderInfoLog(shader));
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }, []);

    const setupGL = useCallback((canvas: HTMLCanvasElement, width: number, height: number) => {
        const gl = canvas.getContext("webgl");
        if (!gl) return null;

        const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
        const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
        if (!vertexShader || !fragmentShader) return null;

        const program = gl.createProgram();
        if (!program) return null;

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.error(gl.getProgramInfoLog(program));
            gl.deleteProgram(program);
            return null;
        }

        const positions = new Float32Array([
            -1, -1,
            1, -1,
            -1, 1,
            1, 1,
        ]);

        const uvs = new Float32Array([
            0, 0,
            1, 0,
            0, 1,
            1, 1,
        ]);

        const positionBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

        const uvBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, uvs, gl.STATIC_DRAW);

        const positionLocation = gl.getAttribLocation(program, "position");
        const uvLocation = gl.getAttribLocation(program, "uv");

        gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
        gl.enableVertexAttribArray(positionLocation);
        gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
        gl.enableVertexAttribArray(uvLocation);
        gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 0, 0);

        return { gl, program };
    }, [createShader]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const dpr = window.devicePixelRatio || 1;
        const canvasWidth = containerWidth;
        const canvasHeight = height;
        canvas.width = canvasWidth * dpr;
        canvas.height = canvasHeight * dpr;
        canvas.style.width = `${canvasWidth}px`;
        canvas.style.height = `${canvasHeight}px`;

        const setup = setupGL(canvas, canvasWidth, canvasHeight);
        if (!setup) return;

        const { gl, program } = setup;
        glRef.current = gl;
        programRef.current = program;

        gl.useProgram(program);

        // Set uniforms
        const resolutionLocation = gl.getUniformLocation(program, "resolution");
        const colorLocation = gl.getUniformLocation(program, "color");
        const maxOpacityLocation = gl.getUniformLocation(program, "maxOpacity");
        const timeLocation = gl.getUniformLocation(program, "time");
        const flickerChanceLocation = gl.getUniformLocation(program, "flickerChance");
        const flickerSpeedLocation = gl.getUniformLocation(program, "flickerSpeed");
        const colorNumLocation = gl.getUniformLocation(program, "colorNum");
        const pixelSizeLocation = gl.getUniformLocation(program, "pixelSize");

        gl.uniform2f(resolutionLocation, canvasWidth * dpr, canvasHeight * dpr);
        gl.uniform3f(colorLocation, ...memoizedColor);
        gl.uniform1f(maxOpacityLocation, maxOpacity);
        gl.uniform1f(flickerChanceLocation, flickerChance);
        gl.uniform1f(flickerSpeedLocation, flickerSpeed);
        gl.uniform1f(colorNumLocation, colorNum);
        gl.uniform1f(pixelSizeLocation, pixelSize);

        let animationFrameId: number;
        let startTime = performance.now();

        const render = () => {
            if (!isInView) return;
            const time = (performance.now() - startTime) / 1000;
            gl.uniform1f(timeLocation, time);

            gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

            animationFrameId = requestAnimationFrame(render);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold: 0 },
        );

        observer.observe(canvas);

        const handleResize = () => {
            if (container) {
                const newWidth = container.clientWidth;
                setContainerWidth(newWidth);
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        if (isInView) {
            animationFrameId = requestAnimationFrame(render);
        }

        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId);
            observer.disconnect();
            if (gl) {
                gl.deleteProgram(program);
            }
        };
    }, [
        setupGL,
        memoizedColor,
        height,
        maxOpacity,
        flickerChance,
        flickerSpeed,
        isInView,
        containerWidth,
        colorNum,
        pixelSize,
    ]);

    return (
        <div
            ref={containerRef}
            style={width ? { width: `${width}px` } : undefined}
            className={`${width ? '' : 'w-full'} ${className || ''}`}
        >
            <canvas
                ref={canvasRef}
                style={width ? { width: `${width}px` } : undefined}
                className={`${width ? '' : 'w-full'} pointer-events-none rounded-2xl`}
                height={height}
            />
        </div>
    );
};

export default DitheredDots;
