import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "REFORM Privacy Policy",
  description: "How REFORM collects, uses and protects your information.",
  alternates: { canonical: "/privacy" },
};

const email = "contact@use-reform.com";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy" accent="Policy" updated="December 7, 2026"
      intro={'This privacy policy applies to the REFORM app for mobile devices, Windows devices, and web browsers, together with this website and any related services operated by Nate Turner (collectively, the "Application"). Nate Turner is hereby referred to as the "Service Provider".'}
      sections={[
        { title: "Information We Collect", body: [
          "Information you provide:",
          ["Account details: your email address, username, password or authentication tokens, and your sign-in provider (Google, Discord or email)", "Your Content: images, text, 3D models, canvas layouts, tab covers, colors and fonts you upload or create, and your profile photo", "Preferences and settings you choose in the Application", "Support communications, including messages sent through the contact form and any diagnostics you choose to copy and send"],
          "Information collected automatically when you use the Application or this website:",
          ["Your device's Internet Protocol (IP) address", "The pages of the Application that you visit, the time and date of your visit, and the time spent on those pages", "Your browser type, operating system and device viewport dimensions", "Technical and error logs"],
        ] },
        { title: "How We Use Your Information", body: [
          "The Service Provider uses your information to:",
          ["Create and secure your account, including sending confirmation emails", "Store and sync your tabs, images and 3D files between your devices", "Respond to support requests and bug reports", "Understand how the Application is used and improve it", "Send important account notices and required legal notices"],
          "The Service Provider does not send marketing emails. It only sends account confirmation and support messages.",
        ] },
        { title: "Your Content", body: ["Your boards and uploads are private to your account. You currently cannot share boards live with other users. The Service Provider does not sell your content, and never scrapes, sells, or uses your boards or uploaded images to train generative AI models. The Application does not include AI features."] },
        { title: "Analytics, Cookies and Tracking Technologies", body: [
          "The Application and website use Google Analytics and Vercel Analytics to understand traffic and usage and to improve the Application. These services may use cookies and similar technologies and collect information such as your IP address, device and browser details, and pages visited.",
          "Cookies and similar technologies are also used to keep you signed in and support core functionality. Where required by applicable law, the Service Provider will obtain consent before using non-essential tracking technologies. You can block or delete cookies in your browser settings and can opt out of Google Analytics using Google's browser add-on, though some features may not work as intended.",
        ] },
        { title: "Service Providers and Third Party Access", body: [
          "The Service Provider shares information only with trusted service providers that operate the Application on its behalf and do not have an independent use of it:",
          ["Supabase: account authentication, database and file storage", "Vercel: website hosting and analytics", "Google: Google Analytics, and sign-in if you choose Google", "Discord: sign-in if you choose Discord", "Resend: delivery of account confirmation and support emails"],
          "The Service Provider may also disclose information as required by law, such as to comply with a subpoena or similar legal process, or when it believes in good faith that disclosure is necessary to protect its rights, protect your safety or the safety of others, investigate fraud, or respond to a government request.",
          "The Service Provider does not sell your personal information.",
        ] },
        { title: "Your Rights", body: [`You may request access to, correction of, or deletion of your personal data held by the Service Provider. To exercise these rights, or to withdraw consent where processing is based on consent, contact the Service Provider at ${email}. You can also edit your profile and delete your account directly in the Application.`] },
        { title: "Your California Privacy Rights (CCPA/CPRA)", body: [`If you are a California resident, you have the right to know what personal information is collected, the right to delete personal information, the right to opt out of the sale or sharing of personal information, and the right to non-discrimination for exercising these rights. The Service Provider does not sell personal information. To exercise your CCPA/CPRA rights, contact the Service Provider at ${email}.`] },
        { title: "International Data Transfers", body: [
          "The Service Provider and its service providers are based in or process data in the United States. If you use the Application from outside the United States, including the European Economic Area (EEA), your information may be transferred to and processed in countries whose data protection laws differ from those in your jurisdiction.",
          "Where applicable law requires safeguards for international transfers, the Service Provider will use appropriate mechanisms, such as Standard Contractual Clauses approved by the European Commission, adequacy decisions or other legally recognized transfer mechanisms, or your consent where required and legally permitted.",
        ] },
        { title: "Opt-Out Rights", body: [
          "You can stop further collection of information from your mobile device, Windows device, or computer by uninstalling the Application, or by ceasing to use the website. This does not automatically delete information that has already been sent to the Service Provider or to third parties.",
          `To request deletion of your personal data, to withdraw consent, or to exercise any of your rights, contact the Service Provider at ${email}.`,
        ] },
        { title: "Data Retention and Deletion", body: [
          "Your account information and Your Content are kept for as long as your account exists. You can delete your account and uploaded files at any time, and your information is deleted from the Service Provider's database (Supabase) immediately.",
          "Analytics data is retained by Google Analytics and Vercel according to their retention settings. Aggregated and anonymized data may be retained because it no longer identifies you. Some information may be retained where required for legal compliance.",
          `You can also request deletion by contacting the Service Provider at ${email}. The Service Provider will process your request within the timeframes required by applicable law, after verifying your identity.`,
        ] },
        { title: "Children", body: [
          "The Application is not intended for children under 16 years of age, or such higher age as required by applicable law. The Service Provider does not knowingly solicit data from children or market the Application to them, and does not knowingly collect personally identifiable information from children.",
          "If you have reason to believe that a child has provided personally identifiable information to the Service Provider through the Application, please contact the Service Provider so that it can take the necessary actions. If you are under 16 years of age, your parent or guardian must provide consent on your behalf where permitted by law.",
        ] },
        { title: "Security", body: ["The Service Provider is concerned about safeguarding the confidentiality of your information and provides physical, electronic, and procedural safeguards to protect information it processes and maintains. No method of transmission or storage is completely secure, so you should also keep your own backups using the export feature."] },
        { title: "Data Breach Notification", body: ["If a data breach occurs that affects your personal data, the Service Provider will notify you in accordance with applicable legal requirements, including, where required, providing information about the nature of the breach and the steps being taken to address it."] },
        { title: "Your Consent", body: ["Where processing is based on consent, you provide that consent by affirmatively opting in to the relevant feature or action. You may withdraw consent at any time without affecting processing carried out before withdrawal. Processing based on other lawful bases is carried out as described above."] },
        { title: "Changes", body: [
          "The Service Provider may update this Privacy Policy from time to time and will notify you of material changes by posting the updated Privacy Policy with an effective date. Where required by law, the Service Provider will seek your consent to material changes before they take effect.",
          `Previous versions of this Privacy Policy will be made available upon request by contacting the Service Provider at ${email}.`,
          "This privacy policy is effective as of 2026-12-07",
        ] },
        { title: "Contact Us", body: [`If you have any questions regarding privacy while using the Application, or have questions about the practices, please contact the Service Provider via email at ${email}.`] },
      ]}
    />
  );
}
