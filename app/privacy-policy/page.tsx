import privacyData from "@/data/privacyPolicy.json";

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-page">

      <div className="container-width legal-wrapper">

        <div className="legal-header">

          <span className="eyebrow">
            LEGAL
          </span>

          <h1 className="section-heading">
            {privacyData.title}
          </h1>

          <p className="body-large">
            {privacyData.company}
          </p>

        </div>

        <div className="legal-content">

          <p className="legal-intro">
            {privacyData.intro}
          </p>

          {privacyData.sections.map((section) => (

            <div
              key={section.id}
              className="legal-section"
            >

              <h2 className="legal-section-title">
                {section.id}. {section.heading}
              </h2>

              <div className="legal-section-content">

                {section.content.map((item, index) => (

                  <p
                    key={index}
                    className="legal-paragraph"
                  >
                    {item}
                  </p>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}