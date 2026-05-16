'use client';

export function ConceptRenderer({ text }: { text: string }) {
  const paragraphs = text.split('\n\n').filter(Boolean);

  return (
    <div className="space-y-4">
      {paragraphs.map((para, i) => {
        const trimmed = para.trim();

        if (trimmed.startsWith('**') && trimmed.endsWith('**') && !trimmed.includes('\n')) {
          const heading = trimmed.replace(/^\*\*/, '').replace(/\*\*$/, '');
          return <h3 key={i} className="text-lg font-semibold mt-6 mb-2">{heading}</h3>;
        }

        if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
          return (
            <blockquote key={i} className="border-l-2 border-[var(--color-accent)] pl-4 italic text-[var(--color-text-secondary)]">
              {renderInline(trimmed)}
            </blockquote>
          );
        }

        if (trimmed.startsWith('①') || trimmed.startsWith('②') || trimmed.startsWith('③')) {
          return (
            <div key={i} className="flex gap-2 items-start pl-2">
              <span className="text-[var(--color-accent)] font-bold shrink-0">{trimmed.charAt(0)}</span>
              <p>{renderInline(trimmed.slice(1).trim())}</p>
            </div>
          );
        }

        const lines = trimmed.split('\n');
        const isBulletList = lines.every(l => l.trim().startsWith('•') || l.trim().startsWith('-') || l.trim() === '');
        if (isBulletList && lines.filter(l => l.trim().startsWith('•') || l.trim().startsWith('-')).length > 0) {
          return (
            <ul key={i} className="space-y-1.5 pl-1">
              {lines.filter(l => l.trim()).map((line, j) => (
                <li key={j} className="flex gap-2 items-start text-[var(--color-text-secondary)]">
                  <span className="text-[var(--color-accent)] mt-1 shrink-0">•</span>
                  <span>{renderInline(line.replace(/^[•\-]\s*/, ''))}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (lines.length > 1) {
          return (
            <div key={i}>
              {lines.map((line, j) => (
                <p key={j} className={j > 0 ? 'mt-1' : ''}>{renderInline(line)}</p>
              ))}
            </div>
          );
        }

        return <p key={i}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-[var(--color-accent)] font-semibold">{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}
