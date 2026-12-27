import { createRoot } from "react-dom/client";
import { LegalPage, Mail, Ext, type LegalSection } from "@/components/legal/LegalPage";
import "../index.css";

const sections: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <p>
        QBI! Music Studio is run by QBI! Records (“QBI!”, “we”, “us”), which decides how and why your data is used on
        this site. For anything about your data, write to <Mail />.
      </p>
    ),
  },
  {
    id: "data",
    title: "What we collect",
    body: (
      <>
        <ul>
          <li><strong>When you send us a message:</strong> your artist name and email, plus your phone, the package you picked and your references or description if you add them.</li>
          <li><strong>Where that message came from:</strong> the page you were on, the site that sent you to us, and the campaign tags and Google Ads click ID in the link, if there are any.</li>
          <li><strong>When you book a call:</strong> your name, email, the time you pick, your time zone and anything else you write in the booking form.</li>
          <li><strong>When we work together:</strong> our conversations, your vocals, demos and other files, your agreement, and the billing details we need.</li>
          <li><strong>Automatically:</strong> technical data such as your IP address, browser and device, which the services that run this site receive when a page loads.</li>
        </ul>
        <p>Please don't send us sensitive information, such as health data or ID numbers, through the form.</p>
      </>
    ),
  },
  {
    id: "why",
    title: "Why we use it",
    body: (
      <>
        <ul>
          <li><strong>To answer you, arrange your call and make your music.</strong> We need this to prepare or carry out our agreement with you.</li>
          <li><strong>To keep invoices and accounting records.</strong> The law requires it.</li>
          <li><strong>To know which ads work, keep the site safe and defend our rights.</strong> This is our legitimate interest. Where the law asks for your consent to use advertising cookies, we don't use them without it.</li>
        </ul>
        <p>We don't make automated decisions that affect you, and we don't add you to a mailing list because you wrote to us.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and Google Ads",
    body: (
      <>
        <p>We use the Google Ads tag to count how many people contact us after seeing one of our ads.</p>
        <ul>
          <li><strong>In the European Economic Area, the UK and Switzerland,</strong> advertising and analytics cookies are off. The tag still sends Google basic signals without cookies, such as the fact that a page was visited.</li>
          <li><strong>Elsewhere, including the United States,</strong> the tag can store advertising cookies that link a visit or a message to an ad click.</li>
        </ul>
        <p>
          You can block or delete cookies in your browser and the site will keep working. You can also manage the ads you
          see at <Ext href="https://myadcenter.google.com/">Google My Ad Center</Ext> and read{" "}
          <Ext href="https://policies.google.com/technologies/partner-sites">how Google uses data from sites like this one</Ext>.
          The booking calendar comes from zcal, which may use its own cookies.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who receives it",
    body: (
      <>
        <p>We don't sell your data for money. We share what's needed with:</p>
        <ul>
          <li><strong>Our team:</strong> the producers and engineers working on your project, who may be in other countries.</li>
          <li><strong>Lovable:</strong> stores the messages sent through the form and notifies us.</li>
          <li><strong>zcal and Google:</strong> booking, calendar and video calls. Google also provides ad measurement and the fonts on this site.</li>
          <li><strong>GitHub:</strong> hosts this site.</li>
          <li><strong>Email, file delivery, payment and accounting providers</strong> we use to run your project.</li>
          <li><strong>Authorities, courts or advisers,</strong> when the law requires it or we need to defend a claim.</li>
        </ul>
      </>
    ),
  },
  {
    id: "transfers",
    title: "International transfers",
    body: (
      <p>
        Several of these providers and some of our team are outside your country, including in the United States. When data
        protected by European law leaves Europe, it must be covered by a safeguard that law accepts, such as an adequacy
        decision or standard contractual clauses. Write to us if you want to know which one applies.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <ul>
        <li><strong>Messages and bookings:</strong> while we're talking about your project and for as long as a follow-up is reasonable. You can ask us to delete them sooner.</li>
        <li><strong>Projects, agreements and proof of rights:</strong> while the agreement is in force and until any claim about it can no longer be made.</li>
        <li><strong>Invoices:</strong> for as long as tax and accounting law requires.</li>
      </ul>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>
          You can ask to see, correct, delete or receive a copy of your data, limit or object to how we use it, and withdraw
          any consent you gave. Write to <Mail />. We may need to check that it's really you. It's free, and we won't treat
          you differently for asking.
        </p>
        <p>
          If you're in Europe, you can also complain to your data protection authority. In Spain, that's the{" "}
          <Ext href="https://www.aepd.es/">AEPD</Ext>.
        </p>
        <p>
          Some US state laws let you opt out of data being shared for targeted advertising. To do that, write to us or block
          cookies as explained above.
        </p>
      </>
    ),
  },
  {
    id: "minors",
    title: "Minors",
    body: (
      <p>
        Our services are for adults. If you're under 18, a parent or guardian has to contact us and sign for you. If we
        find out a child sent us data without that, we'll delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: <p>If we change this policy, we'll post the new version here with a new date.</p>,
  },
];

createRoot(document.getElementById("root")!).render(
  <LegalPage
    current="privacy"
    title="Privacy"
    updated="December 27, 2026"
    intro={<p>What we do with your data when you visit studio.qbirecords.com, write to us, book a call or work with us.</p>}
    sections={sections}
  />,
);
