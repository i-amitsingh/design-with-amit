const experience = [
  {
    company: 'CRiQ (SportzEngage AI)',
    url: 'https://criq.ai/',
    roles: [
      {
        title: 'Technical Product Manager · Founding team',
        period: 'Nov 2026 – Present',
        contributions: [
          'Own the cricket analytics roadmap and turn priorities into requirements and API contracts for the computer vision and mobile teams.',
          'Led development of Clips, which turns phone footage into 3D ball replays. Shipped Ball Data so coaches and players can review pitch maps, ball speed, and release points.',
          'Set up PostHog events and retention funnels to track feature adoption and guide follow-up releases.',
        ],
      },
    ],
  },
  {
    company: 'Sophrosyne Technologies',
    url: 'https://sophrosynetechnologies.com/',
    description:
      'Sophrosyne is developing a chip that captures ECG signals through wearable devices such as patches, watches, or rings. The system filters the signal, then an AI model checks it for possible anomalies. The product is in beta.',
    roles: [
      {
        title: 'Software Engineer',
        period: 'Nov 2025 – Oct 2026',
        contributions: [
          'Built the beta web portal in React and Redux so care teams could review ECG waveforms and flagged anomalies remotely.',
          'Built sign-in and password-reset APIs. Integrated SendGrid email and Twilio SMS for account setup and emergency alerts.',
        ],
      },
      {
        title: 'Product Designer',
        period: 'Jun 2025 – Oct 2025',
        contributions: [
          'Designed the app and dashboard views that show filtered ECG waveforms and highlight possible anomalies flagged by the model.',
          'Designed how users navigate their readings and manage monitoring features. Built a shared Figma component library for the app and dashboard.',
        ],
      },
      {
        title: 'Product Design Intern',
        period: 'Nov 2024 – May 2025',
        contributions: [
          'Reviewed the companion apps for Garmin, Apple Watch, boAt, Noise, realme, and DIZO. Compared how they present health readings, trends, alerts, and device controls to guide the layout and navigation of Sophrosyne’s wearable app.',
        ],
      },
    ],
  },
  {
    company: 'Saarthi',
    url: 'https://student.joinsaarthi.com/',
    description:
      'Saarthi was building a hiring platform for students at colleges in tier 2 and tier 3 cities with fewer campus placement opportunities. Students could browse and apply for jobs, and employers could use resume scores to help shortlist applicants. Students could also take an AI interview with Elexis and receive scores for grammar, vocabulary, and how confidently they communicated.',
    roles: [
      {
        title: 'User Experience Designer',
        period: 'Sep 2024 – Apr 2025',
        contributions: [
          'Interviewed more than 30 students and used their feedback to simplify profile setup and job search filters.',
          'Designed mobile and web prototypes for browsing job listings, applying for roles, and tracking applications.',
        ],
      },
    ],
  },
];

export function Experience() {
  return (
    <>
      <section
        className="section split-section"
        id="experience"
        aria-labelledby="experience-heading"
      >
        <h2 id="experience-heading">Experience</h2>
        <div className="experience-list">
          {experience.map(({ company, url, description, roles }) => (
            <article key={company}>
              <h3>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${company} website (opens in a new tab)`}
                >
                  {company} <span aria-hidden="true">↗</span>
                </a>
              </h3>
              {description && <p>{description}</p>}
              {roles.map(({ title, period, contributions }) => (
                <div className="role" key={title}>
                  <h4>{title}</h4>
                  <p className="period">{period}</p>
                  <ul className="role-contributions">
                    {contributions.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </div>
      </section>
      <section className="section split-section" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <div className="prose">
          <h3>Indian Institute of Information Technology, Ranchi</h3>
          <p className="period">2021 – 2025</p>
          <p>
            Led the Product Design &amp; Management Wing at House of Geeks, where I ran UX workshops
            and helped organize the House of Hackers hackathon.
          </p>
        </div>
      </section>
    </>
  );
}
