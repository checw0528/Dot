import {
  Bot,
  Box,
  Briefcase,
  Camera,
  CircleCheck,
  Code,
  Database,
  FileText,
  FlaskConical,
  GitCommitHorizontal,
  Heart,
  LayoutGrid,
  Leaf,
  Lightbulb,
  Link2,
  Network,
  Palette,
  PenTool,
  Sparkles,
  Star,
  Terminal,
  Triangle,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const SKILL_ICONS: Record<string, LucideIcon> = {
  react: Box,
  'next.js': Triangle,
  typescript: Code,
  'tailwind css': Wind,
  'styled-components': Palette,
  'ant design': LayoutGrid,
  'rest api': Network,
  supabase: Zap,
  postgresql: Database,
  playwright: FlaskConical,
  vitest: CircleCheck,
  git: GitCommitHorizontal,
  github: Terminal,
  vite: Zap,
  figma: PenTool,
  'figma make': LayoutGrid,
  'claude code': Bot,
};
const SKILL_LABELS: Record<string, string> = { javascript: 'JS', html: 'HTML', css: 'CSS' };
const LINK_ICONS: [string, LucideIcon][] = [
  ['github.com', Code],
  ['linkedin.com', Briefcase],
  ['instagram.com', Camera],
  ['notion.', FileText],
];
const BANNER_ICONS: Record<string, LucideIcon> = {
  leaf: Leaf,
  sparkle: Sparkles,
  palette: Palette,
  code: Code,
  idea: Lightbulb,
  heart: Heart,
  star: Star,
};

export function SkillIcon({ name }: { name: string }) {
  const label = SKILL_LABELS[name.toLowerCase()];
  if (label) return <em>{label}</em>;
  const Icon = SKILL_ICONS[name.toLowerCase()] ?? Code;
  return <Icon />;
}

export function LinkIcon({ url }: { url: string }) {
  const Icon = LINK_ICONS.find(([host]) => url.includes(host))?.[1] ?? Link2;
  return <Icon />;
}

export function BannerIcon({ name }: { name: string }) {
  const Icon = BANNER_ICONS[name];
  return Icon ? <Icon /> : null;
}
