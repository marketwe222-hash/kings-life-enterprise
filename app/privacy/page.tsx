import type { Metadata } from "next";
import { StopCounting } from "./stop-counting";

export const metadata: Metadata = {
  title: "Privacy | Kings Life SARL",
  description: "What this website records about your visit, and how to say no.",
};

const heading = "pt-4 text-2xl font-bold text-[var(--color-primary-900)]";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl space-y-5 px-6 py-14 text-lg leading-relaxed text-gray-800">
        <h1 className="text-4xl font-black text-[var(--color-primary-900)]">Privacy</h1>
        <h2 className={heading}>When you visit this website</h2>
        <p>
          We count visits to learn which pages are useful and which towns our visitors come from. For each visit we
          record the pages opened, the time, the type of device, the website that sent you here, and your approximate
          town and country, worked out from your internet connection.
        </p>
        <p>
          Your browser keeps a random number so that we count you once. We do not record your name or your IP address
          with these visits, and we do not use them for advertising. We delete them after about one year.
        </p>
        <StopCounting />
        <h2 className={heading}>When you book a consultation</h2>
        <p>
          If you send a booking request, we keep the details you typed, such as your name and phone number, so that we
          can call you back.
        </p>
        <h2 className={heading}>Questions</h2>
        <p>
          To ask about your details, or to have them deleted, write to{" "}
          <a href="mailto:kingslifeenterpriseltd@gmail.com" className="break-words font-semibold text-[var(--color-primary-700)] underline">
            kingslifeenterpriseltd@gmail.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
