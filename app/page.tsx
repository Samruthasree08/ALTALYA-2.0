import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";

export default function Home() {
  return (
    <main className="min-h-screen bg-primary text-white">
      
      {/* NAVBAR */}
      <Navbar />

      {/* HERO TEST SECTION */}
      <section className="section-spacing pt-40">
        <Container>

          <div className="glass-card p-12">

            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-cyan-400">
              PREMIUM TRAINING PLATFORM
            </p>

            <h1 className="gradient-text max-w-4xl text-6xl font-bold leading-tight">
              Build Skills for the Future of AI & Technology.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              Altaya Solutions helps students, freshers, and professionals
              master future-ready AI & IT skills through premium learning,
              mentorship, internships, and real-world projects.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button>
                Explore Programs
              </Button>

              <Button variant="secondary">
                Talk to Advisor
              </Button>
            </div>

          </div>

        </Container>
      </section>

      {/* SECTION TITLE TEST */}
      <section className="section-spacing">
        <Container>

          <SectionTitle
            title="Why Altaya?"
            subtitle="A premium learning ecosystem designed for transformation, career growth, and industry readiness."
          />

          <div className="grid gap-8 md:grid-cols-3">

            <div className="glass-card p-8">
              <h3 className="text-2xl font-semibold">
                Industry-Focused Learning
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                Structured AI & IT programs built with practical industry
                relevance and real-world applications.
              </p>
            </div>

            <div className="glass-card p-8">
              <h3 className="text-2xl font-semibold">
                Internship Opportunities
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                Hands-on experience and career exposure through integrated
                internship pathways.
              </p>
            </div>

            <div className="glass-card p-8">
              <h3 className="text-2xl font-semibold">
                Community & Mentorship
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                Continuous growth through alumni interaction, mentorship,
                collaboration, and peer learning.
              </p>
            </div>

          </div>

        </Container>
      </section>

      {/* BUTTON TEST SECTION */}
      <section className="section-spacing">
        <Container>

          <SectionTitle
            title="Reusable Button System"
            subtitle="Testing primary and secondary actions across the design system."
          />

          <div className="flex flex-wrap gap-6">

            <Button>
              Primary Button
            </Button>

            <Button variant="secondary">
              Secondary Button
            </Button>

          </div>

        </Container>
      </section>

      {/* SPACING TEST */}
      <section className="section-spacing">
        <Container>

          <div className="glass-card px-16 py-20">

            <div className="flex flex-col items-center">

              <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
                DESIGN SYSTEM TEST
              </p>

              <h2 className="mt-8 max-w-5xl text-center text-5xl font-bold leading-[1.1] tracking-tight">
                Consistent Spacing & Layout Rhythm
              </h2>

              <p className="mt-8 max-w-4xl text-center text-lg leading-8 text-slate-400">
                This section helps verify typography hierarchy, spacing rhythm,
                container sizing, and visual balance across the system.
              </p>

            </div>

          </div>

        </Container>
      </section>

    </main>
  );
}