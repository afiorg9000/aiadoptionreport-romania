interface RomaniaLensCitationProps {
  text: string;
  className?: string;
}

const RomaniaLensCitation = ({ text, className }: RomaniaLensCitationProps) => {
  const parseTextWithCitations = (input: string) => {
    if (!input) return null;
    const normalized = input.replace(/\[\^(\d+)\]/g, "[$1]");
    const parts = normalized.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[\d+\])/g);

    return parts.map((part, index) => {
      const citeMatch = part.match(/^\[(\d+)\]$/);
      if (citeMatch) {
        const refId = citeMatch[1];
        return (
          <a
            key={index}
            href={`#ro-ref-${refId}`}
            className="text-red-600 hover:text-red-700 cursor-pointer font-medium text-[10px] align-super no-underline mx-0.5"
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById(`ro-ref-${refId}`);
              if (element) {
                element.scrollIntoView({ behavior: "smooth", block: "center" });
                element.classList.add("bg-red-100");
                setTimeout(() => element.classList.remove("bg-red-100"), 2000);
              }
            }}
          >
            [{refId}]
          </a>
        );
      }

      const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
      if (boldMatch) {
        return (
          <strong key={index} className="font-semibold text-foreground">
            {boldMatch[1]}
          </strong>
        );
      }

      const italicMatch = part.match(/^\*([^*]+)\*$/);
      if (italicMatch) {
        return (
          <em key={index} className="italic">
            {italicMatch[1]}
          </em>
        );
      }

      if (!part) return null;
      return <span key={index}>{part}</span>;
    });
  };

  return <span className={className}>{parseTextWithCitations(text)}</span>;
};

export default RomaniaLensCitation;
