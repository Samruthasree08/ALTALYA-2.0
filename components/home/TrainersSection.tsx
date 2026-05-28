import TrainerCard from "@/components/animations/trainer-card";

const trainers = [
  {
    name: "Ramya Ganesh",
    role: "CEO & Trainer",
    quote:
      "I teach what companies actually expect from students entering the industry.",
    image: "/trainers/ramya-ganesh.jpg",
  },
  {
    name: "Vel Eswaran",
    role: "Trainer",
    quote:
      "Skills become valuable only when you know how to apply them in real projects.",
    image: "/trainers/vel-eswaran.jpg",
  },
];

export default function TrainersSection() {
  return (
    <section className="section-spacing trainers-section">
      <div className="container-width">
        <div className="trainers-wrapper">

          <div className="content-spacing">
            <span className="eyebrow">
              Trainers · Mentors · Industry Experts
            </span>

            <h2 className="section-heading trainers-heading">
              Taught by people still building the things you want to learn.
            </h2>
          </div>

          <div className="trainers-grid">
            {trainers.map((trainer) => (
              <TrainerCard
                key={trainer.name}
                trainer={trainer}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}