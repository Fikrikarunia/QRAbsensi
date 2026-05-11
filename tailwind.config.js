import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.svelte',
        './resources/js/**/*.js',
    ],

    theme: {
        extend: {
            colors: {
                "surface-container": "#e6eeff",
                "on-tertiary-fixed": "#161c22",
                "tertiary": "#1f262b",
                "surface": "#f8f9ff",
                "secondary-container": "#dfe0e0",
                "on-primary-fixed-variant": "#294678",
                "on-surface-variant": "#44474f",
                "primary-fixed": "#d7e2ff",
                "primary": "#002452",
                "primary-container": "#1b3a6b",
                "on-tertiary-container": "#9fa5ad",
                "on-secondary-fixed": "#1a1c1c",
                "surface-variant": "#d5e3fc",
                "inverse-primary": "#acc7ff",
                "on-background": "#0d1c2e",
                "on-tertiary-fixed-variant": "#41474e",
                "surface-bright": "#f8f9ff",
                "secondary-fixed-dim": "#c6c6c7",
                "error-container": "#ffdad6",
                "background": "#f8f9ff",
                "on-surface": "#0d1c2e",
                "on-primary": "#ffffff",
                "on-secondary-container": "#616363",
                "secondary": "#5d5f5f",
                "on-secondary-fixed-variant": "#454747",
                "surface-dim": "#ccdbf3",
                "surface-tint": "#425e91",
                "inverse-on-surface": "#eaf1ff",
                "inverse-surface": "#233144",
                "on-tertiary": "#ffffff",
                "on-secondary": "#ffffff",
                "outline-variant": "#c4c6d0",
                "surface-container-highest": "#d5e3fc",
                "surface-container-lowest": "#ffffff",
                "secondary-fixed": "#e2e2e2",
                "tertiary-fixed": "#dde3eb",
                "outline": "#747780",
                "on-error": "#ffffff",
                "on-error-container": "#93000a",
                "primary-fixed-dim": "#acc7ff",
                "on-primary-fixed": "#001a40",
                "tertiary-container": "#353b41",
                "on-primary-container": "#89a5dd",
                "surface-container-high": "#dce9ff",
                "surface-container-low": "#eff4ff",
                "tertiary-fixed-dim": "#c1c7cf",
                "error": "#ba1a1a"
            },
            borderRadius: {
                "DEFAULT": "0.125rem",
                "lg": "0.25rem",
                "xl": "0.5rem",
                "full": "0.75rem"
            },
            spacing: {
                "lg": "40px",
                "container-max": "1280px",
                "base": "8px",
                "sm": "12px",
                "gutter": "24px",
                "md": "24px",
                "xs": "4px",
                "xl": "64px"
            },
            fontFamily: {
                sans: ['Public Sans', ...defaultTheme.fontFamily.sans],
                "code": ["Public Sans"],
                "body-md": ["Public Sans"],
                "label-sm": ["Public Sans"],
                "body-lg": ["Public Sans"],
                "h3": ["Public Sans"],
                "h1": ["Public Sans"],
                "h2": ["Public Sans"]
            },
            fontSize: {
                "code": ["14px", { "lineHeight": "1.4", "fontWeight": "400" }],
                "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
                "label-sm": ["14px", { "lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "600" }],
                "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                "h3": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
                "h1": ["40px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "h2": ["32px", { "lineHeight": "1.25", "letterSpacing": "-0.01em", "fontWeight": "600" }]
            }
        },
    },

    plugins: [forms],
};
