/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 主色调 - Coral 珊瑚色系 (l.ml design system)
        primary: {
          50: '#fff3ee',
          100: '#ffe3d6',
          200: '#ffc9b5',
          300: '#ffa78d',
          400: '#ff8a6a',
          500: '#ff6b4a',
          600: '#ef5433',
          700: '#d1401f',
          800: '#a83419',
          900: '#7d2814',
          950: '#451309'
        },
        // 中性色 - 暖灰，深浅模式通用 (l.ml design system)
        gray: {
          50: '#faf7f5',
          100: '#f1ebe7',
          200: '#e2d7d0',
          300: '#cabcb2',
          400: '#ab978a',
          500: '#8c7568',
          600: '#6f5a4e',
          700: '#56433a',
          800: '#382a22',
          900: '#211712',
          950: '#120b08'
        },
        // 辅助色 - 暖棕灰，高对比文字档 (l.ml design system)
        accent: {
          50: '#faf6f3',
          100: '#f0e8e2',
          200: '#ddd0c6',
          300: '#c9b6a9',
          400: '#a89384',
          500: '#8a7263',
          600: '#6b584a',
          700: '#4d3d32',
          800: '#2b1e16',
          900: '#1a110b',
          950: '#0b0605'
        },
        // 深色模式背景 - 暖棕灰，高对比文字档 (l.ml design system)
        dark: {
          50: '#faf6f3',
          100: '#f0e8e2',
          200: '#ddd0c6',
          300: '#c9b6a9',
          400: '#a89384',
          500: '#8a7263',
          600: '#6b584a',
          700: '#4d3d32',
          800: '#2b1e16',
          900: '#1a110b',
          950: '#0b0605'
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          'sans-serif'
        ],
        display: ['Unbounded', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.08)',
        'glass-sm': '0 4px 16px rgba(0, 0, 0, 0.06)',
        glow: '0 0 20px rgba(255, 107, 74, 0.25)',
        'glow-lg': '0 0 40px rgba(255, 107, 74, 0.35)',
        card: '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 40px rgba(0, 0, 0, 0.08)',
        'inner-glow': 'inset 0 1px 0 rgba(255, 255, 255, 0.1)'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-primary': 'linear-gradient(135deg, #ff6b4a 0%, #d1401f 100%)',
        'gradient-dark': 'linear-gradient(135deg, #3a2a23 0%, #0b0605 100%)',
        'gradient-glass':
          'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        'mesh-gradient':
          'radial-gradient(at 40% 20%, rgba(255, 107, 74, 0.12) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(255, 216, 168, 0.08) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(255, 107, 74, 0.08) 0px, transparent 50%)'
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shimmer: 'shimmer 2s linear infinite',
        glow: 'glow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 107, 74, 0.25)' },
          '100%': { boxShadow: '0 0 30px rgba(255, 107, 74, 0.4)' }
        }
      },
      backdropBlur: {
        xs: '2px'
      },
      borderRadius: {
        '4xl': '2rem'
      }
    }
  },
  plugins: []
}
