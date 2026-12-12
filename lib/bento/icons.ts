import GithubIcon from "@/core/components/icons/github.svg";
import GmailIcon from "@/core/components/icons/gmail.svg";
import InstagramIcon from "@/core/components/icons/instagram.svg";
import LetterboxdIcon from "@/core/components/icons/letterboxd.svg";
import LinkedinIcon from "@/core/components/icons/linkedin.svg";
import LogoIcon from "@/core/components/icons/logo.svg";
import SteamIcon from "@/core/components/icons/steam.svg";
import TiktokIcon from "@/core/components/icons/tiktok.svg";

import type { BentoIconName } from "./types/schema";

export const BENTO_ICONS: Record<BentoIconName, React.ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  gmail: GmailIcon,
  instagram: InstagramIcon,
  letterboxd: LetterboxdIcon,
  linkedin: LinkedinIcon,
  logo: LogoIcon,
  steam: SteamIcon,
  tiktok: TiktokIcon,
};
