import { Icon } from "./Icons";

export default function ResumeLink({ className }: { className: string }) {
  return (
    <a className={className} href="/Manuel_Graterol_Portfolio_Resume.pdf" download>
      <Icon name="download" size={16} />
      Download résumé <span className="resume-format">(PDF)</span>
    </a>
  );
}
