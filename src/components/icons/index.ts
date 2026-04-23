import GitHubIcon from "./GitHubIcon.astro";
import LinkedInIcon from "./LinkedInIcon.astro";
import YouTubeIcon from "./YouTubeIcon.astro";
import CredlyIcon from "./CredlyIcon.astro";

export const icons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  credly: CredlyIcon
};

export type IconName = keyof typeof icons;
