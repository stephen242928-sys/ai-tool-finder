import {
  PenLine,
  Image as ImageIcon,
  Clapperboard,
  Code2,
  Megaphone,
  ListChecks,
  Briefcase,
  GraduationCap,
  Mic,
  FlaskConical,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Writing: PenLine,
  'Image Generation': ImageIcon,
  'Video Creation': Clapperboard,
  Coding: Code2,
  Marketing: Megaphone,
  Productivity: ListChecks,
  Business: Briefcase,
  Education: GraduationCap,
  Audio: Mic,
  Research: FlaskConical,
};

/**
 * Line icon for a category, shown in a gradient glass tile.
 * Falls back to a sparkle for categories without a dedicated icon.
 */
export default function CategoryIcon({ name, className = 'w-14 h-14' }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Sparkles;
  return (
    <span className={`icon-chip ${className}`} aria-hidden="true">
      <Icon className="w-1/2 h-1/2" strokeWidth={1.6} />
    </span>
  );
}
