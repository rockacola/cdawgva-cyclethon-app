import { createSystem, defaultConfig, defineConfig, defineRecipe } from '@chakra-ui/react';

// Light values use _light, not base: Chakra's own tokens (bg, fg, border) define _light, which
// would win over base and leave the default grey in light mode.
// Warm neutrals, see docs/adr/0003-visual-direction.md. Every token has a light and a dark value.
const P = {
  // light
  paper: '#ffffff',
  paperDim: '#fbfaf8',
  paperMuted: '#f4f2ee',
  ink: '#1f1e1d',
  inkDim: '#474645',
  inkMuted: '#6f6c68',
  rule: '#ece9e3',
  ruleStrong: '#d8d3ca',
  ruleControl: '#8a867f',
  // dark
  darkPaper: '#121110',
  darkPaperDim: '#1a1918',
  darkPaperMuted: '#262422',
  darkPaperPanel: '#1a1918',
  darkInk: '#f2efe9',
  darkInkDim: '#cfcac1',
  darkInkMuted: '#948e84',
  darkRule: '#2c2a27',
  darkRuleStrong: '#3d3a36',
  darkRuleControl: '#6f6a62',
};

// Interface and body text share one family, headings use the tighter cut. Japanese falls through
// to Noto Sans JP, which the root layout loads on demand.
const SANS = 'var(--font-body), var(--font-jp), system-ui, sans-serif';
const SANS_HEADING = 'var(--font-heading), var(--font-body), var(--font-jp), system-ui, sans-serif';

const MOTION =
  'background-color .2s ease-out, color .2s ease-out, transform .2s ease-out, box-shadow .2s ease-out';

const buttonRecipe = defineRecipe({
  base: {
    borderRadius: 'pill',
    fontWeight: '500',
    transition: MOTION,
  },
  variants: {
    variant: {
      accent: {
        _hover: { opacity: 0.88 },
        bg: 'accent.solid',
        color: 'accent.contrast',
      },
      ghost: {
        _hover: { bg: 'bg.muted' },
      },
      solid: {
        _hover: { opacity: 0.88 },
        bg: 'ink',
        color: 'bg',
      },
      subtle: {
        _hover: { bg: 'tint.peachStrong' },
        bg: 'tint.peach',
        color: 'fg',
      },
    },
  },
});

const config = defineConfig({
  globalCss: {
    // !important: Chakra's own link and button styles set a grey focus ring that would win
    '*:focus-visible': {
      '--focus-ring-color': 'var(--chakra-colors-accent-fg)',
      outline: '2px solid var(--chakra-colors-accent-fg) !important',
      outlineOffset: '2px !important',
    },
  },
  theme: {
    layerStyles: {
      // A soft filled card, no border
      card: {
        value: {
          background: 'bg.subtle',
          borderRadius: 'card',
          padding: { base: '5', md: '6' },
        },
      },
      // A card for headline figures, tinted blue
      cardTint: {
        value: {
          background: 'tint.card',
          borderRadius: 'card',
          padding: { base: '5', md: '6' },
        },
      },
      // A card for things to do (links, actions), tinted peach
      cardAction: {
        value: {
          background: 'tint.peach',
          borderRadius: 'card',
          padding: { base: '5', md: '6' },
        },
      },
      // A card that lifts on hover (wrap links in it and keep the focus ring)
      cardInteractive: {
        value: {
          _hover: {
            '@media (prefers-reduced-motion: no-preference)': {
              boxShadow: 'lift',
              transform: 'translateY(-2px)',
            },
          },
          background: 'bg.subtle',
          borderRadius: 'card',
          padding: { base: '5', md: '6' },
          transition: MOTION,
        },
      },
      // A filled call to action
      accentSolid: {
        value: {
          background: 'accent.solid',
          color: 'accent.contrast',
        },
      },
      // Menus, popovers and tooltips
      panel: {
        value: {
          background: 'bg.panel',
          borderRadius: 'control',
          boxShadow: 'floating',
        },
      },
      // A filter or selector pill
      chip: {
        value: {
          background: 'tint.peach',
          borderRadius: 'pill',
          color: 'fg.muted',
          paddingBlock: '1.5',
          paddingInline: '3.5',
          transition: MOTION,
        },
      },
      chipActive: {
        value: {
          background: 'ink',
          borderRadius: 'pill',
          color: 'bg',
          paddingBlock: '1.5',
          paddingInline: '3.5',
          transition: MOTION,
        },
      },
    },
    textStyles: {
      // Large figures
      display: {
        value: {
          fontFamily: 'heading',
          fontSize: { base: '36px', md: '48px' },
          fontWeight: '500',
          letterSpacing: '-0.02em',
          lineHeight: { base: '1.1', md: '1.05' },
        },
      },
      title: {
        value: {
          fontFamily: 'heading',
          fontSize: { base: '26px', md: '32px' },
          fontWeight: '500',
          letterSpacing: '-0.015em',
          lineHeight: { base: '1.2', md: '1.15' },
        },
      },
      heading: {
        value: {
          fontFamily: 'heading',
          fontSize: '22px',
          fontWeight: '500',
          letterSpacing: '-0.01em',
          lineHeight: '1.25',
        },
      },
      // Heading face at the size set on the element
      headingTight: {
        value: {
          fontFamily: 'heading',
          fontWeight: '500',
          letterSpacing: '-0.01em',
          lineHeight: '1.1',
        },
      },
      wordmark: {
        value: {
          fontFamily: 'heading',
          fontSize: '18px',
          fontWeight: '600',
        },
      },
      // Paragraphs
      body: {
        value: {
          color: 'fg.muted',
          fontFamily: 'body',
          fontSize: { base: '16px', md: '17px' },
          fontWeight: '400',
          letterSpacing: '-0.01em',
          lineHeight: '1.55',
          // Japanese needs more air between lines
          '[lang="ja"] &': { lineHeight: '1.7' },
        },
      },
      // Paragraph size with no colour, for text on a filled band
      bodyPlain: {
        value: {
          fontFamily: 'body',
          fontSize: { base: '16px', md: '17px' },
          fontWeight: '400',
          letterSpacing: '-0.01em',
          lineHeight: '1.55',
          '[lang="ja"] &': { lineHeight: '1.7' },
        },
      },
      // Caption size with no colour, for text on a filled band
      captionPlain: {
        value: {
          fontFamily: 'body',
          fontSize: '13px',
          fontWeight: '400',
          lineHeight: '1.4',
        },
      },
      // The body face at the size and colour set on the element
      plain: {
        value: {
          fontFamily: 'body',
        },
      },
      ui: {
        value: {
          fontFamily: 'body',
          fontSize: '15px',
          fontWeight: '500',
          lineHeight: '1.3',
        },
      },
      // Section labels, sentence case
      label: {
        value: {
          color: 'accent.fg',
          fontFamily: 'body',
          fontSize: '14px',
          fontWeight: '600',
          lineHeight: '1.3',
        },
      },
      labelMuted: {
        value: {
          color: 'fg.subtle',
          fontFamily: 'body',
          fontSize: '14px',
          fontWeight: '600',
          lineHeight: '1.3',
        },
      },
      labelPlain: {
        value: {
          fontFamily: 'body',
          fontSize: '14px',
          fontWeight: '600',
          lineHeight: '1.3',
        },
      },
      caption: {
        value: {
          color: 'fg.subtle',
          fontFamily: 'body',
          fontSize: '13px',
          fontWeight: '400',
          lineHeight: '1.4',
        },
      },
      // Figures: tabular so columns line up
      numeric: {
        value: {
          fontFamily: 'body',
          fontVariantNumeric: 'tabular-nums',
        },
      },
    },
    recipes: {
      button: buttonRecipe,
    },
    tokens: {
      radii: {
        badge: { value: '8px' },
        card: { value: '20px' },
        control: { value: '12px' },
        embed: { value: '16px' },
        media: { value: '16px' },
        pill: { value: '9999px' },
      },
      fonts: {
        body: { value: SANS },
        heading: { value: SANS_HEADING },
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
        accent: {
          DEFAULT: { value: { _light: '#d94a1f', _dark: '#e8633a' } },
          // Text on the page and on filled accent buttons
          contrast: { value: { _light: '#ffffff', _dark: '#121110' } },
          // Accent used as text or a link
          fg: { value: { _light: '#b83a10', _dark: '#f08a62' } },
          solid: { value: { _light: '#c2410c', _dark: '#e8633a' } },
        },
        bg: {
          DEFAULT: { value: { _light: P.paper, _dark: P.darkPaper } },
          muted: { value: { _light: P.paperMuted, _dark: P.darkPaperMuted } },
          panel: { value: { _light: P.paper, _dark: P.darkPaperPanel } },
          subtle: { value: { _light: P.paperDim, _dark: P.darkPaperDim } },
        },
        border: {
          DEFAULT: { value: { _light: P.rule, _dark: P.darkRule } },
          // Borders of inputs that must be seen
          control: { value: { _light: P.ruleControl, _dark: P.darkRuleControl } },
          emphasized: { value: { _light: P.ruleStrong, _dark: P.darkRuleStrong } },
        },
        chart: {
          bar: { value: { _light: '#e56a3f', _dark: '#c4572f' } },
          barActive: { value: { _light: '#c2410c', _dark: '#f08a62' } },
          // Earlier editions, next to the current edition in orange
          barPast: { value: { _light: '#a9c8e2', _dark: '#2f5878' } },
          line: { value: { _light: P.ink, _dark: P.darkInk } },
        },
        fg: {
          DEFAULT: { value: { _light: P.ink, _dark: P.darkInk } },
          muted: { value: { _light: P.inkDim, _dark: P.darkInkDim } },
          subtle: { value: { _light: P.inkMuted, _dark: P.darkInkMuted } },
        },
        // A filled band for the cause, close to the Tiltify blue. Text on it is band.contrast
        band: {
          DEFAULT: { value: { _light: '#08395c', _dark: '#0f3a5c' } },
          contrast: { value: { _light: '#ffffff', _dark: '#f2efe9' } },
        },
        // Pale colour fills for cards and chips, text on them is fg or fg.muted
        tint: {
          // Stat cards (information)
          card: { value: { _light: '#e8f1f8', _dark: '#16293a' } },
          // Chips (things you can act on, close to the orange accent)
          peach: { value: { _light: '#ffe9df', _dark: '#3a1d12' } },
          peachStrong: { value: { _light: '#ffd9c7', _dark: '#4a2616' } },
        },
        // Primary button fill, its text is bg
        ink: { value: { _light: '#171717', _dark: P.darkInk } },
      },
      shadows: {
        floating: {
          value: { _light: '0 8px 30px rgba(23,23,23,0.08)', _dark: '0 8px 30px rgba(0,0,0,0.5)' },
        },
        lift: {
          value: { _light: '0 6px 20px rgba(23,23,23,0.06)', _dark: '0 6px 20px rgba(0,0,0,0.4)' },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
