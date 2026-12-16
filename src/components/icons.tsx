import {
  ArrowDown as PhArrowDown,
  ArrowUpRight as PhArrowUpRight,
  Command as PhCommand,
  Copy as PhCopy,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  Globe as PhGlobe,
  Hash as PhHash,
  type Icon,
  type IconProps,
  LinkedinLogo,
  MagnifyingGlass,
  TerminalWindow,
  WhatsappLogo,
} from "@phosphor-icons/react";

/**
 * One icon family for the whole site (Phosphor), one weight, decorative by default.
 * Components keep passing width/height like before; Phosphor forwards them to the <svg>.
 */
function themed(PhIcon: Icon) {
  function SiteIcon(props: IconProps) {
    return <PhIcon size={20} weight="regular" aria-hidden {...props} />;
  }
  SiteIcon.displayName = `Icon(${PhIcon.displayName ?? "Phosphor"})`;
  return SiteIcon;
}

export const ArrowUpRight = themed(PhArrowUpRight);
export const ArrowDown = themed(PhArrowDown);
export const Download = themed(DownloadSimple);
export const Mail = themed(EnvelopeSimple);
export const Terminal = themed(TerminalWindow);
export const Command = themed(PhCommand);
export const Globe = themed(PhGlobe);
export const Copy = themed(PhCopy);
export const Search = themed(MagnifyingGlass);
export const Hash = themed(PhHash);
export const GitHub = themed(GithubLogo);
export const LinkedIn = themed(LinkedinLogo);
export const WhatsApp = themed(WhatsappLogo);
