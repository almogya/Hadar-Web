import { Fragment, ReactNode } from "react";

/**
 * Renders the light markdown used in article bodies (blank-line paragraphs,
 * "- " bullet lines, **bold**) as semantic HTML. Presentation only: the text
 * itself is never altered. Strings without markup render as one paragraph per
 * blank-line block, exactly as before.
 */

const inline = (text: string): ReactNode[] => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
};

const RichText = ({ text }: { text: string }) => {
  const blocks = text.trim().split(/\n\s*\n/);
  const out: ReactNode[] = [];

  blocks.forEach((block, bi) => {
    const lines = block.split("\n");
    let para: string[] = [];
    let list: string[] = [];

    const flushPara = () => {
      if (para.length) {
        out.push(
          <p key={`p${bi}-${out.length}`}>
            {para.map((l, li) => (
              <Fragment key={li}>
                {li > 0 && <br />}
                {inline(l)}
              </Fragment>
            ))}
          </p>,
        );
        para = [];
      }
    };
    const flushList = () => {
      if (list.length) {
        out.push(
          <ul key={`u${bi}-${out.length}`}>
            {list.map((l, li) => (
              <li key={li}>{inline(l)}</li>
            ))}
          </ul>,
        );
        list = [];
      }
    };

    for (const raw of lines) {
      const line = raw.trimEnd();
      const m = /^\s*[-•]\s+(.*)$/.exec(line);
      if (m) {
        flushPara();
        list.push(m[1]);
      } else if (line.trim()) {
        flushList();
        para.push(line.trim());
      }
    }
    flushPara();
    flushList();
  });

  return <>{out}</>;
};

export default RichText;
