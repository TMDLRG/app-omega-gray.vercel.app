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
              {trimmed}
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
