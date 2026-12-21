import { aerovia } from "./aerovia";
import booklyThumbnail from "../../assets/booklyThumbnail.png";
import sehatSetuThumbnail from "../../assets/sehatSetuThumbnail.png";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  demo?: { url: string; note: string };
  image?: string;
  imageAlt?: string;
  codeLinks?: { label: string; url: string }[];
  sections: {
    title: string;
    text?: string;
    items?: string[];
    engineering?: boolean;
    benchmark?: [string, number, number, number][];
    figure?: { file: string; alt: string; caption: string };
    gallery?: { name: string; count: number };
  }[];
};

export const projects: Project[] = [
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

export const technicalProjects: Project[] = [
  aerovia,
  {
    slug: "lumi-gpt",
    title: "Lumi GPT",
    subtitle: "Full-stack AI chat with streaming responses",
    description: "A chat workspace where users can choose a model, watch responses arrive as they’re generated, and return to saved conversations.",
    codeLinks: [
      { label: "Frontend source", url: "https://github.com/i-amitsingh/lumi-client" },
      { label: "Backend source", url: "https://github.com/i-amitsingh/lumi-server" },
    ],
    sections: [
      {
        title: "Project overview",
        text: "The core workflow is to send a prompt, see a reply without waiting for the entire response, and pick up the thread later. That requires three pieces: a React client for composing and displaying messages, an Express API to manage sessions and call OpenRouter, and MongoDB for accounts and conversation history.",
      },
      {
        title: "Setting up the frontend and backend",
        text: "The client and server live in separate repositories. Each has an npm dev script. The server needs a MongoDB connection, a session signing secret, and an OpenRouter API key. The client uses Vite’s local API proxy or its configured API URL. It gets the available models from the server and uses the current-user endpoint to restore a session after page reload.",
      },
      {
        title: "How the data is organized",
        text: "A User record stores account details and the preferred model. A Conversation record belongs to one user and contains a title, the conversation model, and ordered messages with user or assistant roles. The sidebar loads conversation summaries first. Selecting a thread fetches its message history.",
      },
      {
        title: "The chat experience",
        text: "After signing in, a user can start a chat, select a model, or reopen a previous conversation from the sidebar. The first prompt becomes the basis for the conversation title. The React client displays answers as they arrive and renders Markdown, including syntax-highlighted code blocks. Users can delete a conversation and save a preferred model in their profile.",
      },
      {
        title: "How one message travels through the stack",
        items: [
          "On the first send, the React client creates a conversation. It shows the user’s message and an empty assistant message immediately.",
          "The Express API looks up the conversation under the signed-in user, saves the prompt, and sends the conversation history and selected model to OpenRouter.",
          "The server relays reply fragments as server-sent events. The browser reads the stream incrementally and updates the same assistant message as text arrives.",
          "Once generation finishes, the server saves the completed reply in MongoDB so it can be loaded when the user reopens the conversation.",
        ],
      },
      {
        title: "Accounts and conversation history",
        text: "React Router separates the public login and signup screens from the protected chat workspace. The API uses cookie-based authentication and scopes conversation reads, updates, deletion, and message sending to the signed-in user.",
      },
      {
        title: "An end-to-end walkthrough",
        text: "Sign up, choose a model, and send a first prompt such as “Explain how a cache works.” Watch for the reply to appear incrementally. Then ask a follow-up like “When does it become stale?” That second request sends the prior messages to OpenRouter as context. Reload the page and reopen the thread to check that both turns were saved. Finally, delete the conversation and confirm it disappears from the sidebar.",
      },
      {
        title: "Current limitation",
        text: "The client creates an abort controller for Stop, but the request helper doesn’t receive its signal. As a result, pressing Stop resets the client’s streaming state while the request may continue.",
      },
    ],
  },
  {
    slug: "devtinder",
    title: "DevTinder",
    subtitle: "Full-stack developer discovery and connections",
    description: "A networking app where developers set up a profile, discover peers, and connect when a recipient accepts their request.",
    codeLinks: [
      { label: "Frontend source", url: "https://github.com/i-amitsingh/DevTinderBE/tree/main/FE" },
      { label: "Backend source", url: "https://github.com/i-amitsingh/DevTinderBE/tree/main/BE" },
    ],
    sections: [
      {
        title: "Project overview",
        text: "The smallest useful version of DevTinder needs profiles, discovery, and mutual consent. Two people can browse and express interest independently, but a connection appears only after a recipient accepts an incoming request. The app stores that workflow explicitly so the feed, inbox, and connections list can each show the right state.",
      },
      {
        title: "Setting up the frontend and backend",
        text: "The repository keeps the Vite frontend in FE and the Express API in BE. Install dependencies and run the npm dev script in each directory. The API reads its MongoDB connection string and signing secret from environment variables. The development client points to the API on localhost port 3000.",
      },
      {
        title: "How the data is organized",
        text: "MongoDB holds two main records. User stores account and profile fields such as name, photo, bio, and skills. ConnectionRequest stores the sender, the recipient, and the current decision. A pending incoming request and a mutual connection are two views of that same record at different stages.",
      },
      {
        title: "The discovery workflow",
        text: "Users sign up, edit their developer profile, and browse one profile card at a time. They can express interest or skip a card. The recipient sees incoming requests in a separate view and can accept or reject them. An accepted request appears in both users’ connections.",
      },
      {
        title: "Frontend",
        text: "The React and TypeScript frontend uses React Router for the feed, profile, requests, and connections pages. Redux Toolkit stores account, feed, request, and connection state in separate slices. Axios calls the backend. The feed advances after the server confirms a decision, and profile editing updates the signed-in user state after the save returns.",
      },
      {
        title: "Backend and request lifecycle",
        items: [
          "Express and Mongoose handle account and profile operations and persist users and connection requests in MongoDB.",
          "The feed excludes the signed-in developer and anyone already linked to them by a request record, including skipped profiles. The backend supports page and limit parameters.",
          "A request stores the sender, recipient, and status. A recipient can move an interested request to accepted or rejected. The connections query treats accepted requests as mutual and returns the other developer’s profile.",
        ],
      },
      {
        title: "An end-to-end walkthrough",
        items: [
          "Create two accounts and add distinct bios and skills. The frontend saves a profile through the API and updates its account state from the response.",
          "Sign in as the first developer, find the second developer in the feed, and send interest. Express writes an interested request, then the card is removed from the frontend feed after confirmation.",
          "Sign in as the second developer and open Requests. The API returns incoming interested requests and the sender details needed for each card. Accept the request to update the record.",
          "Open Connections from both accounts. Each should see the other person. Repeat with a fresh pair and reject the request to verify that it leaves the inbox without creating a connection.",
        ],
      },
      {
        title: "Current limitation",
        text: "The API supports pagination, but the client loads a single batch before showing its empty state. The feed can therefore show an empty state after the first batch even when the server has more profiles.",
      },
    ],
  },
];

export const allProjects = [...projects, ...technicalProjects];
