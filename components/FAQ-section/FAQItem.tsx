type FAQItemProps = {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  id: string;
};

export default function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
  id,
}: FAQItemProps) {
  const answerId = `${id}-answer`;

  return (
    <div className="border-b border-stone-300">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center justify-between gap-5 py-3.5 text-left text-[15px] text-stone-900"
        >
          <span>{question}</span>
          <span
            aria-hidden="true"
            className={`select-none text-xl font-light leading-none transition-transform duration-300 ease-in-out ${
              isOpen ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </button>
      </h3>

      <div
        id={answerId}
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="pb-4 pr-7 text-sm leading-relaxed text-stone-600">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}