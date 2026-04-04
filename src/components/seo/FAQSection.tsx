export interface FAQItem {
  question: string;
  answer: string;
}

export function FAQSection({
  faqs,
  heading,
}: {
  faqs: FAQItem[];
  heading: string;
}) {
  return (
    <section className="bg-warm-off-white px-8 sm:px-14 py-16">
      <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
        Frequently Asked Questions
      </p>
      <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-6">
        {heading}
      </h2>
      <div className="max-w-[780px]">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className={`py-5 border-b border-border ${i === 0 ? "border-t" : ""}`}
          >
            <h3 className="font-display text-[19px] font-medium text-obsidian leading-snug mb-2.5">
              {faq.question}
            </h3>
            <p
              className="text-sm text-gray-600 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: faq.answer }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
