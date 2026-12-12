import { links } from "../profile";
import { Icon } from "./Icons";

const labels = { linkedin: "LinkedIn", github: "GitHub" } as const;

export default function ProfileLink({ profile, className }: { profile: keyof typeof labels; className: string }) {
  return (
    <a className={className} href={links[profile]} target="_blank" rel="noopener noreferrer">
      <Icon name={profile} />
      {labels[profile]}
      <Icon name="arrowOut" size={15} />
    </a>
  );
}
