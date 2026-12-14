import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SeoHead from "../components/seo/SeoHead";
import Container from "../components/ui/Container";
import Spinner from "../components/ui/Spinner";
import ErrorState from "../components/ui/ErrorState";
import Breadcrumb from "../components/ui/Breadcrumb";
import { useFaqs } from "../hooks/usePublicData";

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-base font-bold text-gray-900">{faq.question}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.answer}</p>}
    </div>
  );
}

export default function Faq() {
  const { data: faqs, isLoading, isError, refetch } = useFaqs();
  const [openId, setOpenId] = useState(null);

  return (
    <>
      <SeoHead title="Frequently Asked Questions" description="Answers to common questions about bulk uniform orders." />

      <section className="bg-brand-900 py-14 text-center text-white">
        <Container>
          <div className="flex justify-center">
            <Breadcrumb dark items={[{ label: "Home", to: "/" }, { label: "FAQ" }]} />
          </div>
          <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">Frequently Asked Questions</h1>
        </Container>
      </section>

      <Container className="max-w-3xl py-16">
        {isLoading && <Spinner />}
        {isError && <ErrorState message="Could not load FAQs." onRetry={refetch} />}
        {faqs?.map((faq) => (
          <FaqItem
            key={faq.id}
            faq={faq}
            isOpen={openId === faq.id}
            onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
          />
        ))}
      </Container>
    </>
  );
}
