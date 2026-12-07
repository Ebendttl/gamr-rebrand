import Link from "next/link";
import { LegalDoc, LegalIdentityDetails, LegalSection } from "@/components/LegalDoc";
import { pageMetadata } from "@/lib/site";
import { LEGAL_IDENTITY, isTodoValue } from "@/src/config/legal";

export const metadata = pageMetadata(
  "/terms",
  "Terms of use",
  "The terms for using gamr.africa, including intellectual property, pitch submissions, links, liability and governing law.",
);

export default function TermsPage() {
  const dpContact = isTodoValue(LEGAL_IDENTITY.dataProtectionEmail) ? (
    <span>
      {LEGAL_IDENTITY.dataProtectionEmail} (or <a href="mailto:info@gamr.africa">info@gamr.africa</a>)
    </span>
  ) : (
    <a href={`mailto:${LEGAL_IDENTITY.dataProtectionEmail}`}>{LEGAL_IDENTITY.dataProtectionEmail}</a>
  );

  return (
    <LegalDoc title="Terms of use" updated="30 November 2026">
      <LegalSection title="About these terms and operator">
        <p>
          These terms apply to your use of gamr.africa, run by Gamr (“Gamr”, “we”, “us”). By using the site you agree to them. Our{" "}
          <Link href="/privacy">privacy policy</Link> explains your data-protection rights in full.
        </p>
        <LegalIdentityDetails />
      </LegalSection>

      <LegalSection title="Using the site">
        <ul>
          <li>Use the site lawfully and only for its intended purpose.</li>
          <li>Do not try to disrupt or gain unauthorised access to the site, or upload anything harmful such as malware.</li>
          <li>Do not use the forms to send spam, or to submit someone else’s details or work without their permission.</li>
          <li>Make sure the information you send us is accurate and that you have the right to share it.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Intellectual property">
        <p>
          The site’s content, including text, graphics, game artwork, video and the Gamr name and logo, belongs to Gamr or its licensors.
          Partner and client logos belong to their owners. You may view the site and share links to it; please ask us before reusing any of
          its content.
        </p>
      </LegalSection>

      <LegalSection title="Pitch submissions and IP declarations">
        <ul>
          <li>
            Sending a pitch does not oblige Gamr to publish, fund or develop your game, or to enter into any agreement. Any publishing,
            funding or co-development arrangement only exists once it is agreed in a separate written contract.
          </li>
          <li>
            You keep ownership of your game and your pitch materials. Sending them lets Gamr use them only to review and assess your pitch.
            Third-party studios normally keep their underlying IP; publishing rights are agreed by platform, territory and term.
          </li>
          <li>
            By ticking the IP declaration you confirm that you own, or have the rights to, the game you pitch (including its code, art,
            music and other assets), and that any IP notes you provide are accurate.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="How pitch files, IP declarations and personal data are handled">
        <ul>
          <li>
            <strong>What is collected</strong>: the details you enter in our Contact, Brief or Pitch forms (including contact details,
            project notes, uploaded pitch decks or briefs up to 10 MB, external build/video/deck links, IP ownership declarations and IP
            notes, and privacy consent), plus anti-spam metadata (a hidden field, fill duration and IP address) and technical hosting logs.
          </li>
          <li>
            <strong>Why</strong>: to route and reply to your enquiry, evaluate game pitches and brand briefs, confirm IP ownership
            declarations before review, send you a submission receipt email, and protect the forms from spam and abuse.
          </li>
          <li>
            <strong>Where it is stored</strong>: form text, IP declarations and uploaded pitch or brief files are transmitted via Resend to
            the routed Gamr team inbox (uploaded files travel as email attachments; the website does not keep a database or public file
            bucket). External links you supply stay on the third-party service where you placed them. Rate-limit IP entries sit only in
            temporary server memory, and Vercel processes technical hosting logs.
          </li>
          <li>
            <strong>How long it is kept</strong>: we retain submissions, uploaded pitch files and IP declarations only for as long as
            necessary to review and respond to your submission, maintain relevant business dealings, comply with legal obligations, resolve
            disputes and enforce agreements. When no longer required, they are securely deleted or anonymised. In-memory spam-check data
            clears after about ten minutes; Vercel retains hosting logs for a limited period.
          </li>
          <li>
            <strong>Who sees it</strong>: each submission goes only to the Gamr team inbox responsible for that route. Game pitches, pitch
            files and IP declarations are seen only by Gamr’s publishing team and are never shared outside Gamr without your permission.
            Resend and Vercel process data only as service providers to deliver email and host the site.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Links to other sites">
        <p>
          The site links to other services, such as Roblox, mycitylife.gg, Instagram and Google Maps. We are not responsible for their
          content or how they handle your data; their own terms and policies apply.
        </p>
      </LegalSection>

      <LegalSection title="Liability">
        <p>
          We work to keep the site accurate and available, but it is provided “as is” and may change, contain errors or be unavailable at
          times. To the extent the law allows, Gamr is not liable for any indirect or consequential loss arising from your use of the site.
          Nothing in these terms limits liability that cannot be limited by law.
        </p>
      </LegalSection>

      <LegalSection title="Governing law">
        <p>
          These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Nigeria have jurisdiction over any
          dispute about them.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          We may update these terms; the date at the top shows when they last changed. General questions go to{" "}
          <a href="mailto:info@gamr.africa">info@gamr.africa</a>. Data-protection requests go to {dpContact}.
        </p>
      </LegalSection>
    </LegalDoc>
  );
}
