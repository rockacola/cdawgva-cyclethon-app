import { createSystem, defaultConfig, defineConfig, defineRecipe } from '@chakra-ui/react';

// The Ledger palette
const L = {
  // light
  paper: '#f6f1e7',
  paperDim: '#efe8da',
  paperMuted: '#e5dac8',
  ink: '#1a1614',
  inkDim: '#4a4239',
  inkMuted: '#86796a',
  rule: '#dcd3bf',
  ruleStrong: '#bfb59e',
  // dark
  darkPaper: '#1a1614',
  darkPaperDim: '#261f1a',
  darkPaperMuted: '#322820',
  darkPaperPanel: '#201c18',
  darkInk: '#f0e8d8',
  darkInkDim: '#c4b8a8',
  darkInkMuted: '#8a7e6e',
  darkRule: '#3d302a',
  darkRuleStrong: '#564540',
};

// Named styles. Phase A of docs/adr/0003-visual-direction.md: the values equal the look the
// components had before they were named, so changing the look later is a change in this file.
const buttonRecipe = defineRecipe({
  variants: {
    variant: {
      accent: {
        _hover: { opacity: 0.85 },
        bg: 'accent',
        color: 'white',
      },
    },
  },
});

const config = defineConfig({
  theme: {
    layerStyles: {
      // A bordered box with 1px rules
      card: {
        value: {
          borderColor: 'border',
          borderWidth: '1px',
          padding: '5',
        },
      },
      // A card that reacts to the pointer (same as card until the look changes)
      cardInteractive: {
        value: {
          borderColor: 'border',
          borderWidth: '1px',
          padding: '5',
        },
      },
      // A filled call to action
      accentSolid: {
        value: {
          background: 'accent',
          color: 'white',
        },
      },
      // Menus, popovers and tooltips
      panel: {
        value: {
          background: 'bg',
          borderRadius: 'panel',
          borderWidth: '1px',
        },
      },
      // A filter or selector pill
      chip: {
        value: {
          background: 'transparent',
          borderColor: 'border',
          borderRadius: 'pill',
          borderWidth: '1px',
          color: 'fg.muted',
          paddingBlock: '1',
          paddingInline: '3',
        },
      },
      chipActive: {
        value: {
          background: 'accent',
          borderColor: 'accent',
          borderRadius: 'pill',
          borderWidth: '1px',
          color: 'bg',
          paddingBlock: '1',
          paddingInline: '3',
        },
      },
    },
    textStyles: {
      // Large figures, serif with tight tracking. Size stays on the element
      display: {
        value: {
          fontFamily: 'heading',
          fontWeight: '400',
          letterSpacing: '-0.03em',
          lineHeight: '0.95',
        },
      },
      title: {
        value: {
          fontFamily: 'heading',
          letterSpacing: '-0.03em',
          lineHeight: '1',
        },
      },
      heading: {
        value: {
          fontFamily: 'heading',
          letterSpacing: '-0.02em',
        },
      },
      headingTight: {
        value: {
          fontFamily: 'heading',
          letterSpacing: '-0.02em',
          lineHeight: '1',
        },
      },
      headingSoft: {
        value: {
          fontFamily: 'heading',
          letterSpacing: '-0.01em',
        },
      },
      // Serif face with no tracking of its own (small figures and names)
      body: {
        value: {
          fontFamily: 'heading',
        },
      },
      // Small monospace captions
      caption: {
        value: {
          fontFamily: 'mono',
          fontSize: 'xs',
        },
      },
      captionWide: {
        value: {
          fontFamily: 'mono',
          fontSize: 'xs',
          letterSpacing: 'wide',
        },
      },
      captionLarge: {
        value: {
          fontFamily: 'mono',
          fontSize: 'sm',
        },
      },
      // Uppercase monospace labels. Not named label: Chakra ships a label text style of its own
      sectionLabel: {
        value: {
          color: 'accent',
          fontFamily: 'mono',
          fontSize: 'xs',
          letterSpacing: 'widest',
          textTransform: 'uppercase',
        },
      },
      labelCaps: {
        value: {
          fontFamily: 'mono',
          fontSize: 'xs',
          letterSpacing: 'widest',
          textTransform: 'uppercase',
        },
      },
      labelMuted: {
        value: {
          color: 'fg.subtle',
          fontFamily: 'mono',
          fontSize: 'xs',
          letterSpacing: 'widest',
          textTransform: 'uppercase',
        },
      },
      labelWide: {
        value: {
          fontFamily: 'mono',
          fontSize: 'xs',
          letterSpacing: 'wide',
          textTransform: 'uppercase',
        },
      },
      labelStrong: {
        value: {
          fontSize: 'xs',
          fontWeight: 'semibold',
          letterSpacing: 'wide',
          textTransform: 'uppercase',
        },
      },
      wordmark: {
        value: {
          fontSize: 'sm',
          fontWeight: 'semibold',
          textTransform: 'uppercase',
        },
      },
      labelLarge: {
        value: {
          fontFamily: 'mono',
          fontSize: 'sm',
          letterSpacing: 'widest',
          textTransform: 'uppercase',
        },
      },
      ui: {
        value: {
          fontFamily: 'heading',
          fontSize: 'sm',
          fontWeight: '500',
        },
      },
      numeric: {
        value: {
          fontFamily: 'mono',
        },
      },
    },
    recipes: {
      button: buttonRecipe,
    },
    tokens: {
      radii: {
        // Current values: Chakra's sm is 4px, the literal radii were 2px. Phase B sets the real scale
        badge: { value: '2px' },
        card: { value: '4px' },
        control: { value: '4px' },
        embed: { value: '4px' },
        media: { value: '2px' },
        panel: { value: '2px' },
        pill: { value: '9999px' },
      },
      fonts: {
        heading: { value: 'var(--font-playfair), "Playfair Display", Georgia, serif' },
        mono: { value: 'var(--font-mono), "JetBrains Mono", ui-monospace, Menlo, monospace' },
      },
      colors: {
        // Repurposed as warm amber — used by HomeHero badges
        indigo: {
          50: { value: '#fdf6ed' },
          100: { value: '#f5e4c8' },
          200: { value: '#eaccaa' },
          300: { value: '#dab080' },
          400: { value: '#c98f56' },
          500: { value: '#b8742e' },
          600: { value: '#9a5c1f' },
          700: { value: '#7a4614' },
          800: { value: '#5c320b' },
          900: { value: '#3d2005' },
          950: { value: '#240f00' },
        },
      },
    },
    slotRecipes: {
      table: {
        slots: ['root', 'header', 'body', 'footer', 'row', 'columnHeader', 'cell', 'caption'],
        base: {
          root: {
            rounded: 'md',
          },
        },
      },
    },
    semanticTokens: {
      colors: {
        bg: {
          DEFAULT: { value: { base: L.paper, _dark: L.darkPaper } },
          muted: { value: { base: L.paperMuted, _dark: L.darkPaperMuted } },
          panel: { value: { base: L.paper, _dark: L.darkPaperPanel } },
          subtle: { value: { base: L.paperDim, _dark: L.darkPaperDim } },
        },
        border: {
          DEFAULT: { value: { base: L.rule, _dark: L.darkRule } },
          emphasized: { value: { base: L.ruleStrong, _dark: L.darkRuleStrong } },
        },
        fg: {
          DEFAULT: { value: { base: L.ink, _dark: L.darkInk } },
          muted: { value: { base: L.inkDim, _dark: L.darkInkDim } },
          subtle: { value: { base: L.inkMuted, _dark: L.darkInkMuted } },
        },
        accent: {
          DEFAULT: { value: { base: '#d94a1f', _dark: '#e8633a' } },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
