import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				// Legacy colors
				saffron: '#E67627',
				saffronDeep: '#D2641F',
				charcoal: '#2A2A2A',
				// New Story Component Design Tokens
				'story-bg-start': '#0F1C2E',
				'story-bg-end': '#0B1320',
				'story-accent-gold': '#F2A33A',
				'story-accent-saffron': '#E07A28',
				'story-text-primary': '#EAF0F8',
				'story-text-secondary': '#A9B3C6',
				'story-lines': 'rgba(234,240,248,0.18)',
				// Panel specific backgrounds
				'story-teal-start': '#0C1C1A',
				'story-vault-purple': '#2B1650',
				'story-vault-deep': '#3A1363',
				'story-ritual-warm': '#2A0F07',
				'story-ritual-amber': '#5A260F',
			},
			fontFamily: {
				display: ['Lora', 'serif'],
				sans: ['Inter', 'system-ui', 'sans-serif'],
				heading: ['Lora', 'serif'],
				body: ['Inter', 'system-ui', 'sans-serif'],
				serif: ['Lora', 'Georgia', 'serif']
			},
			fontSize: {
				// Story component type scale
				'story-display-lg': ['76px', { lineHeight: '1.08', letterSpacing: '-0.4px' }],
				'story-display-md': ['56px', { lineHeight: '1.10' }],
				'story-display-sm': ['38px', { lineHeight: '1.12' }],
				'story-h2-lg': ['44px', { lineHeight: '1.18', letterSpacing: '-0.2px' }],
				'story-h2-md': ['34px', { lineHeight: '1.18' }],
				'story-h2-sm': ['26px', { lineHeight: '1.18' }],
				'story-lead-lg': ['22px', { lineHeight: '1.6' }],
				'story-lead-md': ['20px', { lineHeight: '1.6' }],
				'story-lead-sm': ['18px', { lineHeight: '1.6' }],
				'story-body-lg': ['18px', { lineHeight: '1.7' }],
				'story-body-md': ['17px', { lineHeight: '1.7' }],
				'story-body-sm': ['16px', { lineHeight: '1.7' }],
				'story-kicker': ['13px', { lineHeight: '1.4', letterSpacing: '0.8px' }]
			},
			borderRadius: {
				lg: '0',
				md: '0',
				sm: '0',
				xl2: '0',
				'story': '16px'
			},
			maxWidth: {
				'story-container': '1100px'
			},
			spacing: {
				'section-desktop': '14vh',
				'section-tablet': '12vh',
				'section-mobile': '10vh'
			},
			boxShadow: {
				glass: '0 20px 60px rgba(0,0,0,0.06)',
				cta: '0 8px 20px rgba(230,118,39,0.25)',
				ctaHover: '0 12px 28px rgba(230,118,39,0.35)',
				'story': '0 10px 60px rgba(0,0,0,0.25)'
			},
			transitionTimingFunction: {
				'story': 'cubic-bezier(0.22,1,0.36,1)',
				'story-slow': 'cubic-bezier(.2,.8,.2,1)'
			},
			transitionDuration: {
				'story-enter': '600ms',
				'story-exit': '450ms',
				'story-parallax': '1200ms'
			},
			backdropBlur: {
				xs: '2px'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0', opacity: '0' },
					to: { height: 'var(--radix-accordion-content-height)', opacity: '1' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)', opacity: '1' },
					to: { height: '0', opacity: '0' }
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(10px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-out': {
					'0%': { opacity: '1', transform: 'translateY(0)' },
					'100%': { opacity: '0', transform: 'translateY(10px)' }
				},
				'scale-in': {
					'0%': { transform: 'scale(0.95)', opacity: '0' },
					'100%': { transform: 'scale(1)', opacity: '1' }
				},
				'scale-out': {
					from: { transform: 'scale(1)', opacity: '1' },
					to: { transform: 'scale(0.95)', opacity: '0' }
				},
				'slide-in-right': {
					'0%': { transform: 'translateX(100%)' },
					'100%': { transform: 'translateX(0)' }
				},
				'slide-out-right': {
					'0%': { transform: 'translateX(0)' },
					'100%': { transform: 'translateX(100%)' }
				},
				'dashMove': {
					'0%': { strokeDashoffset: '80' },
					'50%': { strokeDashoffset: '0' },
					'100%': { strokeDashoffset: '-80' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.3s ease-out',
				'fade-out': 'fade-out 0.3s ease-out',
				'scale-in': 'scale-in 0.2s ease-out',
				'scale-out': 'scale-out 0.2s ease-out',
				'slide-in-right': 'slide-in-right 0.3s ease-out',
				'slide-out-right': 'slide-out-right 0.3s ease-out',
				'dashMove': 'dashMove 3.6s ease-in-out infinite',
				'enter': 'fade-in 0.3s ease-out, scale-in 0.2s ease-out',
				'exit': 'fade-out 0.3s ease-out, scale-out 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
