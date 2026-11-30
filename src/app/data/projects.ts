import booklyThumbnail from "../../assets/booklyThumbnail.png";
import sehatSetuThumbnail from "../../assets/sehatSetuThumbnail.png";

export const projects = [
  {
    slug: "bookly",
    title: "Bookly",
    subtitle: "A reading app for time between stops",
    description: "A mobile reading concept for students and young professionals who want to read on commutes and trips, even when they have only a few minutes.",
    image: booklyThumbnail,
    imageAlt: "Bookly showing a reading library and current progress",
    sections: [
      {
        title: "Problem",
        text: "Commutes, flights, and station queues offer time to read, but the time comes in uneven bursts. Physical books take up space and limit the selection a traveler can carry. On a phone, notifications and busy reading interfaces compete for attention. Frequent interruptions also make it easy to lose your place, switch books, or abandon a chapter.",
      },
      {
        title: "Research approach",
        text: "Desk research on mobile reading and travel UX pointed to noisy environments, one-handed use, and frequent switches to maps, tickets, or messages. It also suggested that small goals and a dedicated reading view could make travel reading easier. The proposed validation plan combined interviews with 8–12 young office workers, observation on public transport, a review of Kindle and Pocket, and a survey comparing books started and finished while traveling.",
      },
      {
        title: "Who it’s for",
        items: [
          "Riya, 21, takes a 40-minute metro ride each way. After class, she wants a short reading session and a clear sense of progress before social apps pull her attention away.",
          "Aman, 27, travels by train and plane for work. He wants to carry fewer books and get back into a story quickly after boarding calls or announcements.",
        ],
      },
      {
        title: "Design goals",
        text: "The concept aims to get a reader into a book in under five seconds, support sessions of two to fifteen minutes, and make it easier to finish a chapter or short story. The interface should keep decisions to a minimum while reading and make the next session easy to resume.",
      },
      {
        title: "Design decisions",
        items: [
          "Design for one-handed use, low light, and unreliable connectivity. Keep the reading view full-screen with minimal controls and interruptions.",
          "Break longer material into short chapters or reading tiles that can fit a wait or a ride.",
          "Preserve the last reading position, a short recap, and highlights so the reader can pick up the thread after a break.",
          "Use light progress indicators and optional cues that motivate readers without making a missed day feel like a setback.",
        ],
      },
      { title: "User flow", text: "The flow maps how a reader finds a book, starts a session, and returns to their place later.", gallery: { name: "flow", count: 1 } },
      { title: "Moodboard", text: "Visual references for the reading experience, library, and progress views.", gallery: { name: "moodboard", count: 9 } },
      { title: "Wireframes", text: "Early layouts explore the core screens and how readers get from their library to an active session.", gallery: { name: "wireframes", count: 2 } },
      { title: "Design system", text: "Shared visual and component decisions for the mobile screens.", gallery: { name: "design-system", count: 2 } },
      { title: "Final design", text: "The final mockups show how the library, reading experience, and progress tracking come together.", gallery: { name: "final-design", count: 3 } },
    ],
  },
  {
    slug: "sehatsetu",
    title: "SehatSetu",
    subtitle: "A family health-records app",
    description: "A mobile app concept for families in India to organize medical documents and share the right records during appointments and emergencies.",
    image: sehatSetuThumbnail,
    imageAlt: "SehatSetu showing the app’s welcome screen",
    sections: [
      {
        title: "Problem and goals",
        text: "Families receive records from hospitals, clinics, and diagnostic centers in different formats, from paper reports to PDFs and WhatsApp photos. When previous results are hard to find, clinicians may have an incomplete treatment history and families may face delays or repeated tests. The product goal is to reduce lost reports and speed up retrieval and controlled sharing.",
      },
      {
        title: "Who it’s for",
        items: [
          "A primary account holder, often a parent or adult child, manages family profiles, document uploads, appointments, and sharing permissions.",
          "Family members, including older adults, can view their records. Where permitted, they can add simple details such as symptoms or medications.",
          "Doctors, nurses, and caregivers can receive temporary access to selected records for a consultation.",
        ],
      },
      {
        title: "How the concept works",
        items: [
          "Keep family records in one searchable vault. Accept PDFs, photos, and scans, then use optical character recognition to suggest details such as date, test name, lab, doctor, and reference ranges.",
          "Sort documents by person, category, and date. Give each family member a timeline with filters for labs, doctors, and hospitals, and let people correct suggested labels.",
          "Share selected documents by WhatsApp or give clinicians a link that expires. Keep sharing controls with the primary account holder.",
          "Offer a simpler view for older family members, with larger type and touch targets, clear icons, and guided steps.",
        ],
      },
      { title: "Design process", text: "The case study traces the work from understanding family pain points through mapping user journeys, wireframing, and building a high-fidelity prototype. Testing the wireframes and prototype with users was the proposed feedback step.", gallery: { name: "process", count: 1 } },
      { title: "Personas", text: "The persona boards show the different needs behind uploading records, viewing family history, and granting access during a consultation.", gallery: { name: "personas", count: 3 } },
      { title: "App flow", text: "The flow connects family profiles to document upload, retrieval, and sharing.", gallery: { name: "flow", count: 1 } },
      { title: "Wireframes", text: "The wireframes explore how families navigate the vault and find or share a report.", gallery: { name: "wireframes", count: 3 } },
      { title: "Design system", text: "The design boards document the visual foundations and reusable elements behind the interface.", gallery: { name: "design-system", count: 2 } },
    ],
  },
];

export type Project = (typeof projects)[number];
