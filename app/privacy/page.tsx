import Link from "next/link";
import { LegalDoc, LegalIdentityDetails, LegalSection } from "@/components/LegalDoc";
import { pageMetadata } from "@/lib/site";
import { LEGAL_IDENTITY, isTodoValue } from "@/src/config/legal";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy policy",
  "What personal data Gamr collects through gamr.africa, why, who processes it and your rights under Nigeria’s Data Protection Act 2023 and the GDPR.",
);

export default function PrivacyPage() {
  const dpContact = isTodoValue(LEGAL_IDENTITY.dataProtectionEmail) ? (
    <span>
      {LEGAL_IDENTITY.dataProtectionEmail} (or <a href="mailto:info@gamr.africa">info@gamr.africa</a>)
    </span>
  ) : (
    <a href={`mailto:${LEGAL_IDENTITY.dataProtectionEmail}`}>{LEGAL_IDENTITY.dataProtectionEmail}</a>
  );

  return (
    <LegalDoc title="Privacy policy" updated="30 November 2026">
      <LegalSection title="About this policy and data controller">
        <p>
          This policy explains what personal data, pitch files and IP declarations Gamr (“Gamr”, “we”, “us”) collects through gamr.africa,
          why we collect them, where they are stored, how long they are kept, who sees them and the rights you have.
        </p>
        <LegalIdentityDetails />
        <p>
          For privacy questions or to exercise your data-protection rights, contact {dpContact}. General enquiries go to{" "}
          <a href="mailto:info@gamr.africa">info@gamr.africa</a>.
        </p>
      </LegalSection>

      <LegalSection title="What we collect">
        <p>
          <strong>Contact form.</strong> What your message is about, your name, email address, phone number and company (both optional) and
          your message.
        </p>
        <p>
          <strong>Brief form.</strong> What your brief is about, your company or agency, name, email address, phone number, objective,
          audience and market, the capability you need, timing, budget range, any brief file you upload (up to 10 MB) and how you will
          measure success.
        </p>
        <p>
          <strong>Pitch form.</strong> Your studio or team name and location, your name, role, email address and phone number, team details,
          the game’s title, hook, target audience and platforms, your pitch deck (uploaded file up to 10 MB or external link), links to a
          gameplay video and a playable build with any access notes, your roadmap, budget and funding request, the support you want,
          traction or test data, and your IP ownership declaration and IP notes.
        </p>
        <p>
          <strong>Every form</strong> also records your agreement to this policy and uses spam checks: a hidden field, how long the form was
          open and your IP address, which is held in server memory for about ten minutes to limit repeated submissions.
        </p>
        <p>
          <strong>When you visit the site</strong>, our hosting provider processes technical data such as your IP address, browser and the
          pages you request, so the site can be delivered and kept secure.
        </p>
      </LegalSection>

      <LegalSection title="Why we use it">
        <ul>
          <li>To reply to you and route your enquiry to the team that handles it.</li>
          <li>To review game pitches, pitch files and IP declarations, and to consider brand briefs and partnership requests.</li>
          <li>To send you an email confirming we received your submission.</li>
          <li>To protect the forms from spam and abuse, and to keep the site running and secure.</li>
        </ul>
        <p>We do not sell personal data, and we do not add you to marketing lists because you used a form.</p>
      </LegalSection>

      <LegalSection title="Legal basis">
        <ul>
          <li>
            <strong>Consent</strong>: you agree to this policy when you send a form. You can withdraw consent at any time by emailing us;
            this does not affect processing that has already happened.
          </li>
          <li>
            <strong>Steps before a contract</strong>: when you pitch a game or send a brief, we use your details, pitch materials and IP
            declaration to consider a possible agreement with you.
          </li>
          <li>
            <strong>Legitimate interests</strong>: to run and secure the website and to prevent spam.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Where it’s stored and who sees it">
        <ul>
          <li>
            <strong>Team email inboxes via Resend</strong>: the website does not store form entries, pitch files or IP declarations in a
            database or public file bucket. Resend delivers each submission—and any uploaded pitch deck or brief file as an email
            attachment—directly to the routed Gamr team inbox, and sends your confirmation email. External links you include (such as Google
            Drive, YouTube or a playable build) stay where you host them.
          </li>
          <li>
            <strong>Vercel</strong> hosts the website, runs the form handler and processes the technical request logs described above.
          </li>
          <li>
            <strong>Temporary server memory</strong> holds your IP address for rate limiting only and clears automatically after about ten
            minutes.
          </li>
          <li>
            <strong>Who sees your submission</strong>: each submission goes only to the Gamr team inbox that handles that intent. Game
            pitches, uploaded pitch files and IP declarations are seen only by Gamr’s publishing team and are never shared outside Gamr
            without your permission.
          </li>
        </ul>
        <p>
          We share personal data with anyone else only with your permission or where the law requires it. Resend and Vercel may process data
          outside Nigeria; where data leaves Nigeria or the European Union, we take the steps the law requires to protect it.
        </p>
      </LegalSection>

      <LegalSection title="Cookies and analytics">
        <p>
          The site does not set its own cookies and does not use analytics or advertising trackers. If that changes, we will update this
          policy first.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>
          We retain personal data only for as long as necessary to review and respond to your submission, maintain relevant business
          dealings, comply with legal obligations, resolve disputes and enforce agreements. When it is no longer required, we securely
          delete or anonymise it. Spam-check data held in server memory is cleared after about ten minutes. Hosting logs are kept by Vercel
          for a limited period.
        </p>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>Under Nigeria’s Data Protection Act 2023 you have the right to:</p>
        <ul>
          <li>be told how your personal data is used;</li>
          <li>get a copy of the personal data we hold about you;</li>
          <li>have inaccurate data corrected and, in some cases, deleted;</li>
          <li>restrict or object to how we use it;</li>
          <li>receive your data in a portable format;</li>
          <li>withdraw your consent at any time;</li>
          <li>not be subject to decisions based solely on automated processing.</li>
        </ul>
        <p>
          You can also complain to the Nigeria Data Protection Commission. If you are in the European Union, you have the equivalent rights
          under the General Data Protection Regulation (GDPR) and can complain to the data protection authority where you live.
        </p>
        <p>To use any of these rights, contact {dpContact}. We will reply within the time the law allows.</p>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          The site is served over HTTPS, form submissions and file uploads are checked before they are processed, and access to submissions
          is limited to the team that handles them.
        </p>
      </LegalSection>

      <LegalSection title="Young people">
        <p>If you are under 18, please ask a parent or guardian before you send us personal data.</p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          If we change this policy, we will update the date at the top. Data-protection contact: {dpContact}. General contact:{" "}
          <a href="mailto:info@gamr.africa">info@gamr.africa</a> or UNILAG Guesthouse, University of Lagos, Lagos, Nigeria. See also our{" "}
          <Link href="/terms">terms of use</Link>.
        </p>
      </LegalSection>
    </LegalDoc>
  );
}
