import { useEffect } from 'react';

/**
 * Multi-stop color theme interpolation driven strictly by `assemblyProgress` (0 -> 1).
 */
const THEME_STOPS = [
  {
    at: 0.0,
    background: [11, 13, 18],
    backgroundSecondary: [7, 9, 13],
    surface: [18, 22, 31],
    surfaceSecondary: [26, 32, 44],
    textPrimary: [244, 246, 250],
    textSecondary: [163, 173, 194],
    textMuted: [116, 127, 148],
    accent: [56, 189, 248],
    accentSecondary: [59, 130, 246],
    glowAlpha: 0.2,
    borderAlpha: 0.14,
    borderStrongAlpha: 0.28,
    btnBg: [244, 246, 250],
    btnFg: [11, 13, 18],
    navAlpha: 0.78,
    robotShell: [164, 174, 190],
    robotAccent: [38, 45, 58],
    robotLight: 0.85,
  },
  {
    at: 0.2,
    background: [14, 21, 38],
    backgroundSecondary: [10, 15, 28],
    surface: [22, 32, 54],
    surfaceSecondary: [31, 44, 72],
    textPrimary: [238, 243, 252],
    textSecondary: [168, 182, 206],
    textMuted: [122, 138, 166],
    accent: [59, 130, 246],
    accentSecondary: [56, 189, 248],
    glowAlpha: 0.2,
    borderAlpha: 0.15,
    borderStrongAlpha: 0.3,
    btnBg: [238, 243, 252],
    btnFg: [14, 21, 38],
    navAlpha: 0.8,
    robotShell: [176, 184, 198],
    robotAccent: [56, 65, 80],
    robotLight: 0.92,
  },
  {
    at: 0.42,
    background: [38, 49, 68],
    backgroundSecondary: [28, 37, 52],
    surface: [50, 63, 86],
    surfaceSecondary: [64, 79, 104],
    textPrimary: [232, 236, 242],
    textSecondary: [186, 194, 206],
    textMuted: [145, 155, 170],
    accent: [59, 130, 246],
    accentSecondary: [96, 165, 250],
    glowAlpha: 0.16,
    borderAlpha: 0.16,
    borderStrongAlpha: 0.28,
    btnBg: [240, 242, 246],
    btnFg: [26, 33, 46],
    navAlpha: 0.82,
    robotShell: [198, 202, 208],
    robotAccent: [92, 98, 108],
    robotLight: 1.0,
  },
  {
    at: 0.64,
    background: [186, 193, 204],
    backgroundSecondary: [170, 178, 190],
    surface: [212, 218, 226],
    surfaceSecondary: [198, 204, 214],
    textPrimary: [30, 32, 36],
    textSecondary: [66, 70, 78],
    textMuted: [98, 102, 112],
    accent: [37, 99, 235],
    accentSecondary: [59, 130, 246],
    glowAlpha: 0.12,
    borderAlpha: 0.14,
    borderStrongAlpha: 0.28,
    btnBg: [22, 21, 19],
    btnFg: [244, 239, 230],
    navAlpha: 0.84,
    robotShell: [226, 224, 220],
    robotAccent: [168, 165, 158],
    robotLight: 1.12,
  },
  {
    at: 0.82,
    background: [228, 224, 215],
    backgroundSecondary: [216, 210, 198],
    surface: [242, 238, 230],
    surfaceSecondary: [222, 216, 204],
    textPrimary: [24, 23, 21],
    textSecondary: [68, 64, 58],
    textMuted: [108, 102, 92],
    accent: [37, 99, 235],
    accentSecondary: [59, 130, 246],
    glowAlpha: 0.1,
    borderAlpha: 0.13,
    borderStrongAlpha: 0.28,
    btnBg: [22, 21, 19],
    btnFg: [244, 239, 230],
    navAlpha: 0.85,
    robotShell: [240, 236, 228],
    robotAccent: [216, 210, 198],
    robotLight: 1.24,
  },
  {
    at: 1.0,
    background: [244, 239, 230],
    backgroundSecondary: [234, 227, 213],
    surface: [250, 247, 242],
    surfaceSecondary: [234, 227, 213],
    textPrimary: [22, 21, 19],
    textSecondary: [63, 60, 54],
    textMuted: [108, 102, 92],
    accent: [37, 99, 235],
    accentSecondary: [59, 130, 246],
    glowAlpha: 0.1,
    borderAlpha: 0.12,
    borderStrongAlpha: 0.28,
    btnBg: [22, 21, 19],
    btnFg: [244, 239, 230],
    navAlpha: 0.86,
    robotShell: [247, 243, 234],
    robotAccent: [234, 227, 213],
    robotLight: 1.35,
  },
];

export const LIGHT_EDITORIAL_THEME = {
  background: '#F4EFE6',
  backgroundSecondary: '#EAE3D5',
  surface: '#FAF7F2',
  surfaceSecondary: '#EAE3D5',
  textPrimary: '#161513',
  textSecondary: '#3F3C36',
  textMuted: '#6C665C',
  accent: '#2563EB',
  accentSecondary: '#3B82F6',
  glow: 'rgba(37, 99, 235, 0.10)',
  gradient: 'radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0) 0%, transparent 70%)',
  lighting: 'rgba(255, 255, 255, 0)',
  btnBg: '#161513',
  btnFg: '#F4EFE6',
  robotShell: '#F7F3EA',
  robotAccent: '#EAE3D5',
  eyeColor: '#2563EB',
  eyeGlow: '#3B82F6',
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpRgb(c1, c2, t) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

function hexToRgb(hex) {
  if (Array.isArray(hex)) return hex;
  if (typeof hex !== 'string') return [244, 239, 230];
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toRgbCss(rgb) {
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

function toRgbaCss(rgb, alpha) {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
}

export function sampleThemeAtProgress(rawProgress) {
  const p = Math.max(0, Math.min(1, rawProgress));
  let lower = THEME_STOPS[0];
  let upper = THEME_STOPS[THEME_STOPS.length - 1];

  for (let i = 0; i < THEME_STOPS.length - 1; i += 1) {
    if (p >= THEME_STOPS[i].at && p <= THEME_STOPS[i + 1].at) {
      lower = THEME_STOPS[i];
      upper = THEME_STOPS[i + 1];
      break;
    }
  }

  const span = upper.at - lower.at || 1;
  const t = (p - lower.at) / span;

  const accent = lerpRgb(lower.accent, upper.accent, t);
  const glowAlpha = lerp(lower.glowAlpha, upper.glowAlpha, t);

  return {
    progress: p,
    background: lerpRgb(lower.background, upper.background, t),
    backgroundSecondary: lerpRgb(lower.backgroundSecondary, upper.backgroundSecondary, t),
    surface: lerpRgb(lower.surface, upper.surface, t),
    surfaceSecondary: lerpRgb(lower.surfaceSecondary, upper.surfaceSecondary, t),
    textPrimary: lerpRgb(lower.textPrimary, upper.textPrimary, t),
    textSecondary: lerpRgb(lower.textSecondary, upper.textSecondary, t),
    textMuted: lerpRgb(lower.textMuted, upper.textMuted, t),
    accent,
    accentSecondary: lerpRgb(lower.accentSecondary, upper.accentSecondary, t),
    glowCss: toRgbaCss(accent, glowAlpha),
    gradientCss: 'none',
    lightingCss: 'rgba(0, 0, 0, 0)',
    borderAlpha: lerp(lower.borderAlpha, upper.borderAlpha, t),
    borderStrongAlpha: lerp(lower.borderStrongAlpha, upper.borderStrongAlpha, t),
    btnBg: lerpRgb(lower.btnBg, upper.btnBg, t),
    btnFg: lerpRgb(lower.btnFg, upper.btnFg, t),
    navAlpha: lerp(lower.navAlpha, upper.navAlpha, t),
    robotShell: lerpRgb(lower.robotShell, upper.robotShell, t),
    robotAccent: lerpRgb(lower.robotAccent, upper.robotAccent, t),
    robotLight: lerp(lower.robotLight, upper.robotLight, t),
    atmosphereOpacity: 0,
  };
}

function applyThemeValues(theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement.style;

  const bgCss = toRgbCss(theme.background);
  const bgSecCss = toRgbCss(theme.backgroundSecondary || theme.background);
  const surfCss = toRgbCss(theme.surface);
  const surfSecCss = toRgbCss(theme.surfaceSecondary);
  const inkCss = toRgbCss(theme.textPrimary);
  const inkSecCss = toRgbCss(theme.textSecondary);
  const inkMutedCss = toRgbCss(theme.textMuted);
  const accentCss = toRgbCss(theme.accent);
  const accentSecCss = toRgbCss(theme.accentSecondary || theme.accent);
  const borderCss = toRgbaCss(theme.textPrimary, theme.borderAlpha);
  const borderStrongCss = toRgbaCss(theme.textPrimary, theme.borderStrongAlpha);

  root.setProperty('--background', bgCss);
  root.setProperty('--background-secondary', bgSecCss);
  root.setProperty('--surface', surfCss);
  root.setProperty('--surface-secondary', surfSecCss);
  root.setProperty('--text-primary', inkCss);
  root.setProperty('--text-secondary', inkSecCss);
  root.setProperty('--text-muted', inkMutedCss);
  root.setProperty('--border', borderCss);
  root.setProperty('--border-strong', borderStrongCss);
  root.setProperty('--accent', accentCss);
  root.setProperty('--accent-secondary', accentSecCss);
  root.setProperty('--accent-soft', toRgbaCss(theme.accent, 0.16));
  root.setProperty('--project-glow', theme.glowCss || toRgbaCss(theme.accent, 0.24));
  root.setProperty('--project-gradient', theme.gradientCss || 'none');
  root.setProperty('--project-lighting', theme.lightingCss || 'rgba(0,0,0,0)');
  root.setProperty('--atmosphere-opacity', (theme.atmosphereOpacity ?? 0).toFixed(3));
  root.setProperty('--robot-light', (theme.robotLight ?? 1.35).toFixed(3));
  root.setProperty('--navbar-bg', toRgbaCss(theme.background, theme.navAlpha ?? 0.86));
  root.setProperty('--surface-translucent', toRgbaCss(theme.surface, 0.88));
  root.setProperty('--btn-bg', toRgbCss(theme.btnBg));
  root.setProperty('--btn-fg', toRgbCss(theme.btnFg));
  root.setProperty('--theme-progress', (theme.progress ?? 1).toFixed(3));

  // Sync legacy aliases used across all portfolio sections
  root.setProperty('--bg-cream', bgCss);
  root.setProperty('--bg-cream-deep', surfSecCss);
  root.setProperty('--bg-surface', surfCss);
  root.setProperty('--bg-surface-muted', surfSecCss);
  root.setProperty('--ink-primary', inkCss);
  root.setProperty('--ink-secondary', inkSecCss);
  root.setProperty('--ink-muted', inkMutedCss);
  root.setProperty('--ink-subtle', toRgbaCss(theme.textMuted, 0.82));
  root.setProperty('--accent-blue', accentCss);
  root.setProperty('--border-hairline', borderCss);
}

export function applyThemeProgress(progress) {
  applyThemeValues(sampleThemeAtProgress(progress));
}

/**
 * Smoothly interpolates ANY two theme configuration objects (from `projects.js`
 * or `LIGHT_EDITORIAL_THEME`) based on scroll progress `t` (0 -> 1).
 * Works automatically for any future projects added to `src/data/projects.js`.
 */
export function interpolateThemes(themeA, themeB, rawT, atmosphereOpacity = 1) {
  const a = themeA || LIGHT_EDITORIAL_THEME;
  const b = themeB || LIGHT_EDITORIAL_THEME;
  const t = Math.max(0, Math.min(1, rawT));

  const accent = lerpRgb(hexToRgb(a.accent), hexToRgb(b.accent), t);
  const accentSec = lerpRgb(
    hexToRgb(a.accentSecondary || a.accent),
    hexToRgb(b.accentSecondary || b.accent),
    t
  );

  const activeGradient = t < 0.5 ? a.gradient : b.gradient;
  const activeLighting = toRgbaCss(accent, 0.16 * atmosphereOpacity);
  const robotShell = lerpRgb(
    hexToRgb(a.robotShell || LIGHT_EDITORIAL_THEME.robotShell),
    hexToRgb(b.robotShell || LIGHT_EDITORIAL_THEME.robotShell),
    t
  );
  const robotAccent = lerpRgb(
    hexToRgb(a.robotAccent || LIGHT_EDITORIAL_THEME.robotAccent),
    hexToRgb(b.robotAccent || LIGHT_EDITORIAL_THEME.robotAccent),
    t
  );
  const eyeColorRgb = lerpRgb(
    hexToRgb(a.eyeColor || LIGHT_EDITORIAL_THEME.eyeColor),
    hexToRgb(b.eyeColor || LIGHT_EDITORIAL_THEME.eyeColor),
    t
  );
  const eyeGlowRgb = lerpRgb(
    hexToRgb(a.eyeGlow || LIGHT_EDITORIAL_THEME.eyeGlow),
    hexToRgb(b.eyeGlow || LIGHT_EDITORIAL_THEME.eyeGlow),
    t
  );

  applyThemeValues({
    progress: 1,
    background: lerpRgb(hexToRgb(a.background), hexToRgb(b.background), t),
    backgroundSecondary: lerpRgb(
      hexToRgb(a.backgroundSecondary || a.background),
      hexToRgb(b.backgroundSecondary || b.background),
      t
    ),
    surface: lerpRgb(hexToRgb(a.surface), hexToRgb(b.surface), t),
    surfaceSecondary: lerpRgb(hexToRgb(a.surfaceSecondary), hexToRgb(b.surfaceSecondary), t),
    textPrimary: lerpRgb(hexToRgb(a.textPrimary), hexToRgb(b.textPrimary), t),
    textSecondary: lerpRgb(hexToRgb(a.textSecondary), hexToRgb(b.textSecondary), t),
    textMuted: lerpRgb(hexToRgb(a.textMuted), hexToRgb(b.textMuted), t),
    accent,
    accentSecondary: accentSec,
    glowCss: toRgbaCss(accent, 0.24 * Math.max(0.45, atmosphereOpacity)),
    gradientCss: activeGradient || 'none',
    lightingCss: activeLighting,
    atmosphereOpacity,
    borderAlpha: 0.14,
    borderStrongAlpha: 0.3,
    btnBg: lerpRgb(hexToRgb(a.btnBg), hexToRgb(b.btnBg), t),
    btnFg: lerpRgb(hexToRgb(a.btnFg), hexToRgb(b.btnFg), t),
    navAlpha: 0.86,
    robotShell,
    robotAccent,
    robotLight: 1.25,
  });

  return {
    robotShell,
    robotAccent,
    eyeColorRgb,
    eyeGlowRgb,
  };
}

export default function ThemeController({ initialProgress = 0 }) {
  useEffect(() => {
    applyThemeProgress(initialProgress);
  }, [initialProgress]);

  return null;
}
