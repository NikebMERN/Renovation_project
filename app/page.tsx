import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Design system"
          title="The Samuel Solution"
          subtitle="Foundation stub — reusable tokens and components are ready. Portfolio pages come next."
        />

        <div className="mt-10 flex flex-wrap gap-4">
          <Button variant="primary">Primary action</Button>
          <Button variant="secondary">Secondary action</Button>
        </div>
      </Container>
    </main>
  );
}
