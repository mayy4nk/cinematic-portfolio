/**
 * Central editable portfolio configuration.
 * Replace placeholder values with your personal details, links, and media assets.
 */

export type CharacterAssetConfig =
  | { mode: 'placeholder' }
  | { mode: 'backdrop'; src: string; alt: string }
  | { mode: 'video'; src: string; poster?: string; alt: string }
  | { mode: 'image'; src: string; alt: string }
  | {
      mode: 'sequence';
      frames: string[];
      fps?: number;
      alt: string;
    };

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category:
    | 'AI applications'
    | 'Websites'
    | 'AI-generated advertisements'
    | 'Creative videos'
    | 'Experimental technology';
  description: string;
  details: string;
  tags: string[];
  link: string;
  visualPreset: 'crimson-orbit' | 'neural-grid' | 'liquid-glass' | 'cinema-reel' | 'kinetic-type';
  imageSrc?: string;
  videoSrc?: string;
  featured?: boolean;
  isPlaceholder: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  visualType: 'web' | 'ai' | 'ads' | 'video';
}

export const PORTFOLIO_CONFIG = {
  identity: {
    name: 'Mayank Agarwala',
    logoLabel: 'Mayank®',
    logoSymbol: '✳︎',
    tagline: 'Creative Developer & AI Enthusiast',
    location: '[YOUR LOCATION]',
    availability: 'Open to creative collaborations & projects',
  },

  hero: {
    introLine: "Hey, I'm Mayank.",
    introSubline: 'Creative Developer & AI Enthusiast',
    typewriterText:
      'I build digital experiences at the intersection of technology, creativity and AI.',
    typewriterSpeedMs: 38,
    typewriterStartDelayMs: 600,
    primaryCta: { label: 'Explore my work', href: '#work' },
    secondaryCta: { label: "Let's connect", href: '#contact' },
  },

  /**
   * Replaceable hero background video system.
   * Set `src` to a local MP4 (e.g. '/videos/hero-bg.mp4') to enable mouse-scrubbed video playback
   * over or in place of the Feltling hero poster.
   */
  backgroundVideo: {
    src: '',
    poster: `${import.meta.env.BASE_URL}images/hero-feltling-mayank.jpg`,
    scrubSensitivity: 0.8,
  },

  /**
   * Replaceable personal 3D character asset system.
   * Currently using 'backdrop' mode: full-bleed Feltling wool-felt 3D render of Mayank Agarwala
   * blended directly across the seamless crimson hero (matching the Mainframe / Feltling layout).
   * Switch to 'video' (transparent WebM), 'image', or 'sequence' anytime.
   */
  characterAsset: {
    mode: 'backdrop',
    src: `${import.meta.env.BASE_URL}images/hero-feltling-mayank.jpg`,
    alt: 'Feltling stop-motion wool-felt 3D character of Mayank Agarwala wearing a dark charcoal studio jacket against a glowing crimson backdrop',
  } as CharacterAssetConfig,

  about: {
    headline:
      'Blending code, visual direction, and artificial intelligence into interactive experiences that feel alive.',
    paragraphs: [
      'I am a student currently learning C++ and exploring how AI tools can bring creative ideas and digital experiences to life.',
      'This portfolio is intentionally built with native web fundamentals — React, TypeScript, CSS motion, and browser APIs — keeping interactions sharp, lightweight, and tactile.',
    ],
    interests: [
      'Artificial Intelligence',
      'Software development',
      'Web development',
      'Creative technology',
      'AI-powered products',
    ],
  },

  projects: [
    {
      id: 'project-01',
      index: '01',
      title: 'Wallpapers',
      category: 'Websites',
      description: 'Live wallpapers website built and published on GitHub Pages.',
      details:
        'My live web project hosted at mayy4nk.github.io/wallpapers/. Drop a screenshot into public/images/ and set imageSrc in src/config.ts anytime to show a real preview frame.',
      tags: ['Website', 'GitHub Pages'],
      link: 'https://mayy4nk.github.io/wallpapers/',
      visualPreset: 'crimson-orbit',
      featured: true,
      isPlaceholder: false,
    },
    {
      id: 'project-02',
      index: '02',
      title: 'Project Placeholder — AI Interface',
      category: 'AI applications',
      description:
        'Replace with your AI-powered application, interactive assistant, or workflow tool.',
      details:
        'This card is a ready-to-edit slot for an AI application project. Add a screenshot in public/images/ or a preview clip in public/videos/, then update src/config.ts with your live URL and notes.',
      tags: ['AI', 'React', 'TypeScript', 'API'],
      link: '#contact',
      visualPreset: 'neural-grid',
      isPlaceholder: true,
    },
    {
      id: 'project-03',
      index: '03',
      title: 'Project Placeholder — AI Brand Spot',
      category: 'AI-generated advertisements',
      description:
        'Replace with a cinematic AI-assisted commercial, product reveal, or campaign film.',
      details:
        'Built to highlight vertical or widescreen AI advertisement frames and storyboarded visual direction. Drop your MP4 preview inside public/videos/ to display real footage.',
      tags: ['AI Video', 'Creative Direction', 'Sound Design'],
      link: '#contact',
      visualPreset: 'cinema-reel',
      isPlaceholder: true,
    },
    {
      id: 'project-04',
      index: '04',
      title: 'Project Placeholder — Motion Study',
      category: 'Creative videos',
      description:
        'Replace with a short film, visual reel, title sequence, or motion graphics experiment.',
      details:
        'Use this slot to feature your creative video work, editing rhythm, and color grading style with a clean full-bleed preview.',
      tags: ['Motion', 'Visual Editing', 'Storytelling'],
      link: '#contact',
      visualPreset: 'kinetic-type',
      isPlaceholder: true,
    },
    {
      id: 'project-05',
      index: '05',
      title: 'Project Placeholder — Interactive Lab',
      category: 'Experimental technology',
      description:
        'Replace with a browser experiment, generative visual system, or creative coding prototype.',
      details:
        'Dedicated space for experimental ideas that explore mouse-driven playback, procedural layouts, and human-AI interaction patterns.',
      tags: ['Experiment', 'Native APIs', 'Creative Code'],
      link: '#contact',
      visualPreset: 'liquid-glass',
      featured: true,
      isPlaceholder: true,
    },
  ] as ProjectItem[],

  services: [
    {
      id: 'website-development',
      index: '01',
      title: 'Website Development',
      description:
        'Responsive, fast, and visually distinctive websites crafted with modern TypeScript, React, and custom motion.',
      deliverables: ['Portfolio & Brand Sites', 'Interactive Landing Pages', 'Performance-First UI'],
      visualType: 'web',
    },
    {
      id: 'ai-powered-solutions',
      index: '02',
      title: 'AI-Powered Solutions',
      description:
        'Practical web tools and intelligent workflows that integrate modern AI capabilities into clean user interfaces.',
      deliverables: ['Custom AI Interfaces', 'Workflow Automation', 'Interactive Prototypes'],
      visualType: 'ai',
    },
    {
      id: 'ai-advertisements',
      index: '03',
      title: 'AI Advertisements',
      description:
        'Concept-driven ad visuals and cinematic product campaigns directed with generative media and sharp art direction.',
      deliverables: ['Concept & Storyboards', 'AI Visual Production', 'Campaign Cutdowns'],
      visualType: 'ads',
    },
    {
      id: 'creative-video-production',
      index: '04',
      title: 'Creative Video Production',
      description:
        'Atmospheric edits, motion-led reels, and visual storytelling designed to hold attention across web and social.',
      deliverables: ['Brand & Launch Reels', 'Title Sequences', 'Kinetic Visual Edits'],
      visualType: 'video',
    },
  ] as ServiceItem[],

  skills: [
    { name: 'React', group: 'Frontend' },
    { name: 'TypeScript', group: 'Language' },
    { name: 'JavaScript', group: 'Language' },
    { name: 'Python', group: 'Language' },
    { name: 'C++', group: 'Language' },
    { name: 'HTML', group: 'Frontend' },
    { name: 'CSS', group: 'Frontend' },
    { name: 'Git', group: 'Workflow' },
    { name: 'AI tools', group: 'Intelligence' },
  ],

  contact: {
    email: 'mayankagarwalla7799@gmail.com',
    headline: "Let's build something unforgettable.",
    subtext:
      'Have a project, collaboration idea, or creative brief? Reach out directly using any of the channels below.',
    socials: [
      { label: 'GitHub', handle: '@mayy4nk', href: 'https://github.com/mayy4nk' },
      {
        label: 'LinkedIn',
        handle: 'Mayank Agarwalla',
        href: 'https://www.linkedin.com/search/results/people/?keywords=Mayank%20Agarwalla',
      },
      { label: 'Instagram', handle: '@mayy4nk._', href: 'https://instagram.com/mayy4nk._' },
    ],
  },
} as const;
