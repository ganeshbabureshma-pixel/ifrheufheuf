import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          glow: "hsl(var(--primary-glow))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        eco: {
          light: "hsl(120, 60%, 85%)",
          DEFAULT: "hsl(120, 55%, 45%)", 
          dark: "hsl(120, 65%, 25%)",
          forest: "hsl(140, 70%, 30%)",
          sage: "hsl(95, 40%, 60%)",
          mint: "hsl(150, 50%, 75%)",
        },
        carbon: {
          neutral: "hsl(210, 15%, 50%)",
          low: "hsl(120, 70%, 45%)",
          medium: "hsl(45, 85%, 55%)",
          high: "hsl(0, 75%, 55%)",
          offset: "hsl(200, 70%, 50%)",
        },
        energy: {
          renewable: "hsl(120, 65%, 50%)",
          solar: "hsl(45, 90%, 55%)",
          wind: "hsl(200, 80%, 60%)",
          hydro: "hsl(210, 85%, 65%)",
          fossil: "hsl(15, 70%, 45%)",
        },
        // Enhanced eco-themed colors for Carbon Platform
        eco: {
          light: "hsl(120, 60%, 85%)",
          DEFAULT: "hsl(120, 55%, 45%)", 
          dark: "hsl(120, 65%, 25%)",
          forest: "hsl(140, 70%, 30%)",
          sage: "hsl(95, 40%, 60%)",
          mint: "hsl(150, 50%, 75%)",
        },
        carbon: {
          neutral: "hsl(210, 15%, 50%)",
          low: "hsl(120, 70%, 45%)",     // Green for low emissions
          medium: "hsl(45, 85%, 55%)",   // Yellow/orange for medium
          high: "hsl(0, 75%, 55%)",      // Red for high emissions
          offset: "hsl(200, 70%, 50%)",  // Blue for offsets
        },
        energy: {
          renewable: "hsl(120, 65%, 50%)",
          solar: "hsl(45, 90%, 55%)",
          wind: "hsl(200, 80%, 60%)",
          hydro: "hsl(210, 85%, 65%)",
          fossil: "hsl(15, 70%, 45%)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
