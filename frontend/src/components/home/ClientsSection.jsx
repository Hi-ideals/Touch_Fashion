import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { useClients } from "../../hooks/usePublicData";
import { imageUrl } from "../../api/client";

export default function ClientsSection() {
  const { data: clients } = useClients();
  if (!clients?.length) return null;

  // Each half of the track must be wider than the screen, or a gap shows at the loop point.
  const half = Array.from({ length: Math.ceil(12 / clients.length) }, () => clients).flat();

  return (
    <section className="overflow-hidden bg-white py-16">
      <Container>
        <SectionHeading eyebrow="Trusted by" title="Our Clients" />
      </Container>
      <div className="marquee-track flex w-max" style={{ animationDuration: `${half.length * 3}s` }}>
        {[...half, ...half].map((client, i) => (
          <div
            key={`${client.id}-${i}`}
            aria-hidden={i >= clients.length}
            className="mr-6 flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
          >
            <img src={imageUrl(client.logo)} alt={client.name} className="max-h-full max-w-full object-contain" />
          </div>
        ))}
      </div>
    </section>
  );
}
