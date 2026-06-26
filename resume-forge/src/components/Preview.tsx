import { ResumeData, TemplateKey } from "../lib/types";
import ModernTemplate from "../templates/ModernTemplate";
import ClassicTemplate from "../templates/ClassicTemplate";
import MinimalTemplate from "../templates/MinimalTemplate";

interface Props {
  resume: ResumeData;
  template: TemplateKey;
}

const templates: Record<TemplateKey, React.FC<{ resume: ResumeData }>> = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
};

export default function Preview({ resume, template }: Props) {
  const Template = templates[template];
  const hasContent = resume.personal.name || resume.experience.length > 0 || resume.education.length > 0;

  return (
    <div className="flex flex-col items-center gap-4">
      {!hasContent && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-4">📄</p>
          <p className="text-lg font-medium">Start filling in your details</p>
          <p className="text-sm mt-1">Your resume preview will appear here</p>
        </div>
      )}
      <Template resume={resume} />
    </div>
  );
}
