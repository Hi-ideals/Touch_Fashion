import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      // On mobile it sits one gap above the call/WhatsApp stack in FloatingActions.
      className="fixed bottom-[8.5rem] right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-accent-700 text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-accent-800 hover:shadow-xl sm:bottom-4 sm:h-11 sm:w-11"
    >
      <ArrowUp size={20} />
    </button>
  );
}
