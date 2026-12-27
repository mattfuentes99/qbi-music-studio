import { createRoot } from "react-dom/client";
import { LegalPage, Mail, type LegalSection } from "@/components/legal/LegalPage";
import "../index.css";

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          This site belongs to QBI! Records (“QBI!”, “we”, “us”). Contact: <Mail />.
        </p>
        <p>
          These terms cover the use of studio.qbirecords.com and the music we make or license for you. Before any work
          starts, we both sign an agreement with your package, price, timeline and rights (your “Agreement”). If the
          Agreement and this page say different things, the Agreement wins.
        </p>
        <p>You must be 18 or older to hire us. If you're younger, a parent or guardian has to sign for you.</p>
      </>
    ),
  },
  {
    id: "service",
    title: "Orders, delivery and revisions",
    body: (
      <>
        <ul>
          <li>Sending a message or booking a call is free and doesn't commit you to anything.</li>
          <li>Prices are in US dollars. Your Agreement says how and when you pay, and any taxes that apply.</li>
          <li>Delivery times on this site are for the first version. They start when the brief is approved and, for mixing and mastering, when we have your vocals.</li>
          <li>Revisions are unlimited until your beat sounds the way you want. A different song or a new beat from scratch is a new project.</li>
          <li>You're responsible for the vocals, lyrics, samples and other material you send us, and you confirm you have the right to use them.</li>
        </ul>
      </>
    ),
  },
  {
    id: "ownership",
    title: "What you own in a custom production",
    body: (
      <>
        <p>
          Our packages (THE SINGLE, THE COMBO and THE FULL MEAL) are custom work. Once you've paid in full, the beat and the resulting master are yours. The only exception is any royalty-free sounds in it, which you can use under section 4 but nobody can own exclusively. You can release, distribute,
          register and monetize your song worldwide, with no time limit, no stream limit and no royalties or extra fees owed to us. Sections 5 and 10 explain the two limits: automated claim systems, when they apply, and reselling the beat on its own.
        </p>
        <p>Until full payment, all rights stay with us and the drafts are only for you to review.</p>
        <p>We won't sell or license your custom beat to anyone else.</p>
      </>
    ),
  },
  {
    id: "samples",
    title: "Royalty-free sounds and samples",
    body: (
      <>
        <p>
          Some beats, including exclusive and custom-made ones, may contain sounds, loops or presets from royalty-free
          libraries such as Splice, Cymatics or similar platforms. These libraries license their sounds to multiple users, so
          no one obtains exclusive rights to any individual sound.
        </p>
        <ul>
          <li>You may use these sounds as part of your finished instrumental and song, including for commercial purposes.</li>
          <li>You may not extract them (including from the stems), reuse them in other projects, sell, share or license them separately, or claim exclusive ownership over them.</li>
          <li>Another artist may have used the same sound in a different song. This does not constitute an infringement by us or by them.</li>
        </ul>
        <p>
          When we deliver your beat, we will tell you in writing whether it contains sounds of this type. If we already know before then, we will also say so in your Agreement or, if there is one, on the product listing. We don't publish which sounds we used, but we keep their licenses and will provide them if they are needed to resolve a claim.
        </p>
      </>
    ),
  },
  {
    id: "content-id",
    title: "Content ID and automated claims",
    body: (
      <>
        <p>
          Systems such as YouTube Content ID, Meta Rights Manager (Facebook/Instagram), Audible Magic (Twitch, Dailymotion,
          and others), and similar audio fingerprinting tools on TikTok or SoundCloud scan user uploads and automatically
          claim or block them. These systems require exclusive rights to the entire audio recording.
        </p>
        <p>
          In these terms, <strong>“automated claim systems”</strong> means all of them, and any similar tool on any platform,
          now or in the future.
        </p>
        <ul>
          <li><strong>If the instrumental (your beat) contains royalty-free sounds or any other non-exclusive third-party sounds,</strong> you may not register the instrumental or your song in these systems, either directly or through your distributor (including “social media monetization” or “UGC” packs).</li>
          <li><strong>If you hold a non-exclusive license,</strong> you may not do so under any circumstances.</li>
          <li><strong>If the instrumental is custom-made and contains no third-party sounds,</strong> this limitation does not apply. Please contact us in writing first, so we can confirm it.</li>
        </ul>
        <p>
          This does not prevent you from registering your song under your own name, distributing it to streaming platforms, or
          collecting your royalties. If a distributor offers Content ID or audio protection as an optional add-on, disable it
          whenever this limitation applies. If a registration triggers an erroneous claim, you must cancel it as soon as you
          become aware of it or upon our notice.
        </p>
      </>
    ),
  },
  {
    id: "stems",
    title: "Stems",
    body: (
      <p>
        If your Agreement includes stems, they come from a finished beat and are only for mixing, mastering and using that
        specific production, including its own edits and live versions. You can't extract, isolate or reuse individual sounds
        in other projects, or share or sell them as loops, samples or kits.
      </p>
    ),
  },
  {
    id: "credits",
    title: "Credits and publishing",
    body: (
      <>
        <p>
          Credit the producer wherever the platform allows it, for example <strong>“Prod. by Sir Fraktal”</strong>, using
          the name in your Agreement. Where applicable, credit the mixing and mastering engineers too.
        </p>
        <p>Publishing means the royalties from the composition, which are separate from the master:</p>
        <ul>
          <li><strong>Custom productions:</strong> we don't keep a publishing share, unless your signed Agreement says otherwise.</li>
          <li><strong>Non-exclusive licenses:</strong> 50% for the beat's producer and 50% for the artist and any other writers, unless the license says otherwise.</li>
          <li><strong>Exclusive licenses of an existing beat:</strong> the split written in the license. If it doesn't say, 50/50.</li>
        </ul>
        <p>When you register a song with a split, use those percentages.</p>
      </>
    ),
  },
  {
    id: "non-exclusive",
    title: "Licenses for existing beats",
    body: (
      <>
        <p>
          We work on custom productions. If we ever agree to license you a beat that already exists, this section and your
          written license apply instead of section 3. We keep ownership of the beat, and other artists may license it too.
        </p>
        <ul>
          <li>Your license sets its price, its length and its limits: streams, downloads, paid shows and monetized videos. Uses it doesn't list aren't included.</li>
          <li>If your song is about to pass a limit, tell us. To keep using it beyond that point, you need to upgrade to a higher license or agree an exclusive with us.</li>
          <li>If the license ends or you pass a limit without upgrading, new uses have to stop until we agree on one.</li>
        </ul>
      </>
    ),
  },
  {
    id: "exclusive",
    title: "Exclusives with earlier licenses",
    body: (
      <p>
        If you buy the exclusive of a beat that was licensed before, we stop licensing it from that date. The non-exclusive
        licenses already granted stay valid until they expire or reach their limit, and you accept the beat with them. We'll
        tell you before you buy whether there are any. This doesn't apply to custom beats, which nobody has licensed before.
      </p>
    ),
  },
  {
    id: "resale",
    title: "No resale or sublicensing",
    body: (
      <>
        <p>
          You can't sell, give away, transfer or sublicense a licensed beat, or your license, to another artist. You also
          can't offer any beat we deliver, custom or licensed, as a stand-alone beat, loop or sample pack.
        </p>
        <p>
          You can give your distributor, label, publisher or video team the permissions they need to release and promote your
          own song.
        </p>
      </>
    ),
  },
  {
    id: "refunds",
    title: "Cancellations and refunds",
    body: (
      <>
        <ul>
          <li><strong>Before we start:</strong> you can cancel and we'll refund what you paid.</li>
          <li><strong>Once we've started:</strong> work already done isn't refundable, because it's made to order for you.</li>
          <li><strong>Once files are sent or downloaded:</strong> no refunds. They're digital files and can't be returned.</li>
          <li><strong>If we can't deliver what we agreed:</strong> we'll fix it or refund the part we didn't deliver.</li>
        </ul>
        <p>
          If you're a consumer in the European Union, you normally have 14 days to withdraw from an online purchase. That
          right can be lost for made-to-order work, or for digital content and services that begin early with your express
          consent. We'll ask for that consent in your Agreement. Nothing here removes the rights the law gives you.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Third-party claims and liability",
    body: (
      <>
        <p>
          If someone makes a claim about a beat we delivered, write to us as soon as you can. We'll work with you to answer
          it and provide the license documents needed to resolve it.
        </p>
        <p>You're responsible for claims caused by material you gave us, or by using the music in ways these terms or your Agreement don't allow.</p>
        <p>
          As far as the law allows, our total liability for a project is limited to what you paid us for it, and we aren't
          liable for indirect losses such as expected income, streams or opportunities. We don't promise any commercial
          result. These limits don't apply to fraud, willful misconduct, gross negligence or anything else that can't be
          limited by law.
        </p>
      </>
    ),
  },
  {
    id: "site",
    title: "Using this site",
    body: (
      <p>
        The site's texts, images, logos and beat examples belong to QBI! or to the people who let us use them. You can listen
        to the examples here, but you can't download, copy, sample or release them. The names and logos of schools and other
        organizations show where our team comes from and don't mean they endorse us. We aren't responsible for other sites we link to.
      </p>
    ),
  },
  {
    id: "law",
    title: "Law and changes",
    body: (
      <>
        <p>
          Spanish law applies to these terms. If you're a consumer, you also keep the protections of the law where you live,
          and you can go to the courts there. If something goes wrong, write to us first and we'll try to sort it out.
        </p>
        <p>
          We may update this page. The version that applies to your project is the one published when you signed your
          Agreement. If part of these terms turns out to be invalid, the rest still applies.
        </p>
      </>
    ),
  },
];

createRoot(document.getElementById("root")!).render(
  <LegalPage
    current="legal"
    title="Legal"
    updated="December 27, 2026"
    intro={
      <>
        <p><strong>The short version:</strong> a custom beat you've paid for is yours to release and monetize. Credit the producer, don't resell the beat or its sounds on their own, and keep your song out of automated claim systems, like YouTube Content ID, if the beat uses royalty-free sounds. We'll tell you in writing whether it does.</p>
        <p>The full terms are below.</p>
      </>
    }
    sections={sections}
  />,
);
