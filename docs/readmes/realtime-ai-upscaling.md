# SuperStream AI

SuperStream AI is a prototype for client-side AI super-resolution video streaming.

- Streams 360p video frames over WebSockets.
- Uses an ESPCN PyTorch model to upscale frames 3x with bicubic fallback.
- Uses Python, FastAPI, OpenCV, PyTorch, Next.js, Tailwind, and GSAP.
- Includes live FPS, inference-time, and bandwidth telemetry.
- Source: https://github.com/v1n331h/cloud_gaming_project

The measured Apple MPS benchmark in the local README found that the synthetic ESPCN checkpoint was slower and less accurate than bicubic interpolation for the included clip. These results are prototype measurements, not proof of real-world quality.
