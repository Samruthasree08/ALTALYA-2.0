import Image from "next/image";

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
              <div key={trainer.name} className="trainer-mini-card">

                <div className="trainer-avatar-wrapper">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    width={120}
                    height={120}
                    className="trainer-avatar"
                  />
                </div>

                <div className="trainer-mini-content">
                  <h3 className="card-heading">
                    {trainer.name}
                  </h3>

                  <p className="trainer-role">
                    {trainer.role}
                  </p>

                  <p className="trainer-quote">
                    "{trainer.quote}"
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}