import {
  siApple,
  siCoursera,
  siDiscord,
  siDuolingo,
  siFacebook,
  siFigma,
  siGoogle,
  siInstagram,
  siKhanacademy,
  siNetflix,
  siNotion,
  siRoblox,
  siSpotify,
  siTiktok,
  siUber,
  siWhatsapp,
  siYoutube,
  siZoom,
  type SimpleIcon,
} from "simple-icons";

const slugMap: Record<string, SimpleIcon> = {
  spotify: siSpotify,
  duolingo: siDuolingo,
  notion: siNotion,
  figma: siFigma,
  netflix: siNetflix,
  youtube: siYoutube,
  instagram: siInstagram,
  whatsapp: siWhatsapp,
  zoom: siZoom,
  roblox: siRoblox,
  khanacademy: siKhanacademy,
  coursera: siCoursera,
  apple: siApple,
  discord: siDiscord,
  tiktok: siTiktok,
  uber: siUber,
};

export function getBrandIcon(slug: string): SimpleIcon | undefined {
  return slugMap[slug];
}

export const socialBrandIcons = {
  google: siGoogle,
  apple: siApple,
  facebook: siFacebook,
} as const;
