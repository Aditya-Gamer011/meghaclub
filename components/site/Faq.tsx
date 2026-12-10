import type { ReactNode } from "react";

import { AccordionItem } from "@/components/ui/Accordion";

import styles from "./Faq.module.css";

type Entry = { question: string; answer: ReactNode };

const FAQ: Entry[] = [
  {
    question: "what is meghaclub?",
    answer:
      "Meghaclub is a Hack Club YSWS (You Ship We Ship) with a real-life ending. Build a project, track your time with Hackatime, and every approved hour earns $5 toward your travel to Bangalore. On 23 December we all meet up with Meghana and Mihi and get ice cream.",
  },
  {
    question: "who's running this?",
    answer:
      "Meghaclub is organised by Agm, Ayush, Brahmtej and Aoishik. Meghana and Mihi are the guests of honour (and the ones buying the ice cream).",
  },
  {
    question: "who can participate?",
    answer:
      "Anyone aged 13–18 inclusive. Beginners are very welcome. You just need to be able to get to Bangalore on 23 December to use your stipend at the meetup.",
  },
  {
    question: "how does the travel stipend work?",
    answer:
      "Every approved hour of building is worth $5. Your total shows up as your stipend balance, and you claim it as a travel grant to cover your train, bus, flight or cab to the meetup. 10 approved hours means $50 toward the trip.",
  },
  {
    question: "who pays for the ice cream?",
    answer: "Meghana and Mihi are covering the ice cream. Just show up hungry.",
  },
  {
    question: "what can I ship?",
    answer:
      "Anything you're proud of: a website, game, tool, app, hardware build or electronics project. Choose Hardware or Software when you submit. It should be original and actually work.",
  },
  {
    question: "what if I can't make it on the 23rd?",
    answer:
      "The stipend is for getting to the meetup, so it's only paid out to people who attend. Your project still counts as shipped, and we'd love to see you at the next one.",
  },
  {
    question: "is double-dipping allowed?",
    answer:
      "No. You cannot claim the same work or hours for multiple programs. You may submit a project you entered in another program only if you have made significant changes to it; be transparent about what changed.",
  },
  {
    question: "is this really free?",
    answer: (
      <>
        Yup, it's free to participate. Hack Club is a 501(c)(3) nonprofit. Learn more at{" "}
        <a href="https://the.hackfoundation.org/" target="_blank" rel="noreferrer">
          the Hack Foundation
        </a>
        .
      </>
    ),
  },
  {
    question: "how do I record my hours?",
    answer: (
      <>
        We use{" "}
        <a href="https://hackatime.hackclub.com/" target="_blank" rel="noreferrer">
          Hackatime
        </a>{" "}
        to track time spent building. During signup, you created a Hackatime account. Follow the{" "}
        <a href="https://hackatime.hackclub.com/" target="_blank" rel="noreferrer">
          Hackatime setup guide
        </a>{" "}
        to install a WakaTime-compatible extension for your editor or IDE. Compatible tools can
        include Figma and KiCad too. Once set up, build normally, give your first tracked time a
        few minutes to appear, then check your Projects page. Make sure your time is attached to
        your actual project name, not “Unknown”.
      </>
    ),
  },
  {
    question: "which Hackatime link should I submit?",
    answer: (
      <>
        Open your{" "}
        <a href="https://hackatime.hackclub.com/" target="_blank" rel="noreferrer">
          Hackatime Projects
        </a>{" "}
        page and click the project you want to submit. Do not copy that page's URL directly: it
        may show reviewers zero hours. Instead, click the share button in the top-right, confirm
        with “Share Project”, then copy the generated share link and add that link to your
        submission.
      </>
    ),
  },
  {
    question: "how do I submit a project?",
    answer:
      "Connect Hackatime, open the submission form, choose Hardware or Software, add your project details and public repository, include a working demo or downloadable build and a still screenshot, then select the relevant Hackatime projects. Check everything before sending it in.",
  },
  {
    question: "what makes a good submission?",
    answer:
      "Submit work you actually built, with a public repository, a README explaining what it does and how to run it, a working demo or downloadable build, and a still screenshot. Low-quality or AI-generated work may be removed and can lead to a ban from meghaclub.",
  },
];

export function Faq() {
  return (
    <div className={styles.list}>
      {FAQ.map((entry) => (
        <AccordionItem key={entry.question} question={entry.question}>
          {entry.answer}
        </AccordionItem>
      ))}
    </div>
  );
}
