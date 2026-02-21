# **App Name**: Loord Empire

## Core Features:

- Role-Based Routing: Implement a middleware or Firebase Auth route guard to route users based on their roles to different tier dashboards (Neophyte, Catalyst, Symbiote, Apex, Danger Soul).
- Dynamic 3D Background: Integrate a non-blocking, global 3D background (<QuantumCanvas />) using React Three Fiber and Drei in app/layout.tsx. Ensure dynamic import to prevent SSR hydration errors.
- Sleek Login Page: Create a high-end corporate login page (app/login/page.tsx) with Firebase Auth (Email/Password & GitHub OAuth).
- Hidden State Activation: Implement a hidden state mechanism on the login page. Clicking the main logo 3 times triggers a visually chaotic UI overlay (The Triada Protocol).
- Tier 1 Dashboard (Neophyte): Develop a minimalist dashboard with a glassmorphism UI for Tier 1 users at /neophyte.
- Tier 2 Dashboard (Catalyst): Design a node-based data visualizer dashboard with an Emerald/Obsidian UI for Tier 2 users at /catalyst.
- Tier 3 Dashboard (Symbiote): Implement a real-time robotics telemetry dashboard with a Cyberpunk Yellow UI for Tier 3 users at /symbiote.

## Style Guidelines:

- Primary color: Cyberpunk Yellow (#F7FF00), reflecting the advanced tech and futuristic nature of the platform.
- Background color: Dark desaturated grey (#222222), providing a stark contrast and focusing attention on the vibrant UI elements.
- Accent color: Electric Blue (#7DF9FF), used sparingly to highlight interactive elements and important data points.
- Body and headline font: 'Space Grotesk' sans-serif font, offering a modern, tech-inspired look. Use 'Inter' for longer passages of text.
- Incorporate sleek, minimalist icons representing different functions and data types. The style should match the futuristic and technical aesthetic of the platform.
- Design the layout with a focus on clear data presentation and intuitive navigation. Each tier should have a distinct layout reflecting its purpose and user role.
- Employ subtle animations for transitions and interactions to enhance the user experience and provide visual feedback.