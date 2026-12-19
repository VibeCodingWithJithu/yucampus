import type { Metadata } from 'next';
import { LegalLayout } from '../legal-layout';

export const metadata: Metadata = { title: 'Privacy Policy' };

// Draft (decided 2026-12-19, docs/PRODUCT.md): written from how YuCampus handles data today; a lawyer must check it,
// and the bracketed details must be filled in, before launch.
export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <section>
        <h2>Who we are and our role</h2>
        <p>
          YuCampus is a service of Yubhian Technologies LLP (&quot;we&quot;). Each college that uses YuCampus decides what
          data is entered and why, so under India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act) the college
          is the data fiduciary and we process personal data on its behalf, following its instructions and our
          agreement with it.
        </p>
      </section>
      <section>
        <h2>What personal data YuCampus holds</h2>
        <ul>
          <li>Account details the college enters: name, college email address, mobile number, roles and department.</li>
          <li>Evidence and records people add for accreditation, such as certificates, reports, photos and register entries (for example qualifications and experience of teachers).</li>
          <li>Activity needed to run the service safely: sign-in times, an audit log of changes, and sign-in session records.</li>
          <li>Survey answers given through a public survey link are not linked to a name.</li>
        </ul>
      </section>
      <section>
        <h2>Why we use it</h2>
        <p>
          Only to provide YuCampus to the college: collecting and reviewing evidence, keeping data registers, preparing
          NAAC, NBA, NIRF and AISHE reports, sending reminders and notices about that work, and keeping the service
          secure. We do not sell personal data, show advertising, or use it to train artificial intelligence models.
        </p>
      </section>
      <section>
        <h2>Where it is stored and who else handles it</h2>
        <ul>
          <li>All data is stored on servers in India (Oracle Cloud, Hyderabad region).</li>
          <li>Web traffic passes through Cloudflare to protect and speed up the service; Cloudflare does not keep copies of your data.</li>
          <li>Emails such as invitations and reminders are sent through an email delivery provider: [name of the email provider].</li>
          <li>We share data with authorities only when Indian law requires it.</li>
        </ul>
      </section>
      <section>
        <h2>Cookies</h2>
        <p>
          YuCampus uses one essential cookie to keep you signed in. Unless you tick &quot;Keep me signed in on this
          device&quot;, it ends when you close the browser. There are no advertising or tracking cookies.
        </p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>
          For as long as the college uses YuCampus. When a college stops, its data is deleted within [number] days,
          after the college has had the chance to download it. When a college removes a person&apos;s access, their
          past uploads and the audit log stay part of the college&apos;s records.
        </p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>Under the DPDP Act you can ask to:</p>
        <ul>
          <li>see a summary of the personal data held about you and how it is used;</li>
          <li>correct or complete it, or have it erased where it is no longer needed for the purpose;</li>
          <li>withdraw your consent (this may mean you can no longer use YuCampus for your college);</li>
          <li>nominate someone to act for you, and have your complaint heard.</li>
        </ul>
        <p>
          Ask your college&apos;s YuCampus admin first, as the college controls most of this data. You can also write
          to our Grievance Officer: [name], [email address], [postal address]. We reply within [number] days. If you are
          not satisfied, you may complain to the Data Protection Board of India.
        </p>
      </section>
      <section>
        <h2>Keeping data safe</h2>
        <p>
          Passwords are stored only in scrambled (hashed) form, each college&apos;s data is kept apart from every other
          college&apos;s by the database itself, every change is recorded in an audit log, and connections are encrypted.
        </p>
      </section>
      <section>
        <h2>Children</h2>
        <p>YuCampus accounts are for college staff. Students do not get accounts; their survey answers are anonymous.</p>
      </section>
      <section>
        <h2>Changes to this policy</h2>
        <p>
          When this policy changes in a way that matters, the version above changes and YuCampus asks everyone to read
          and accept it again at their next sign-in.
        </p>
      </section>
    </LegalLayout>
  );
}
