import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalLayout } from '../legal-layout';

export const metadata: Metadata = { title: 'Terms of Use' };

// Draft (decided 2026-12-19, docs/PRODUCT.md): a lawyer must check it, and the bracketed details must be filled in,
// before launch.
export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Use">
      <section>
        <h2>The service</h2>
        <p>
          YuCampus, from Yubhian Technologies LLP, helps colleges collect evidence, keep data registers and prepare
          NAAC, NBA, NIRF and AISHE reports. These terms apply to everyone who signs in. The agreement between Yubhian
          Technologies and the college (fees, support and service levels) applies alongside them.
        </p>
      </section>
      <section>
        <h2>Your account</h2>
        <ul>
          <li>Your college adds you and decides your role. Use only your own account and keep your password private.</li>
          <li>Tell your college admin at once if you think someone else has used your account.</li>
          <li>Your college can change your role or remove your access at any time.</li>
        </ul>
      </section>
      <section>
        <h2>Using YuCampus properly</h2>
        <ul>
          <li>Upload only documents you are allowed to share with your college, and only true information.</li>
          <li>Do not try to reach data your role does not allow, test the security of the service without written permission, or disrupt it.</li>
          <li>Do not upload harmful files or other people&apos;s personal data that the college does not need.</li>
        </ul>
      </section>
      <section>
        <h2>Who owns the data</h2>
        <p>
          The college owns the data and documents it puts into YuCampus. We use them only to provide the service, as
          described in the <Link href="/legal/privacy">Privacy Policy</Link>. The college can download its registers,
          evidence and audit log at any time.
        </p>
      </section>
      <section>
        <h2>Reports and accuracy</h2>
        <p>
          YuCampus prepares data sheets and reports in the order of the current NAAC, NBA, NIRF and AISHE formats, from
          the evidence and records the college has approved. The college remains responsible for checking them before
          submitting anything. YuCampus is not affiliated with or endorsed by NAAC, NBA, NIRF, AISHE, the UGC or AICTE.
        </p>
      </section>
      <section>
        <h2>Availability</h2>
        <p>
          We work to keep YuCampus available and backed up, but it may sometimes be unavailable for maintenance or
          reasons outside our control. Keep your own copies of anything you must submit by a deadline.
        </p>
      </section>
      <section>
        <h2>Ending use</h2>
        <p>
          A college may stop using YuCampus as set out in its agreement; it can download its data first. We may suspend
          an account that breaks these terms.
        </p>
      </section>
      <section>
        <h2>Liability</h2>
        <p>
          To the extent the law allows, our total liability for any claim is limited as set out in the agreement with
          the college: [limit to be agreed]. We are not liable for losses caused by information the college entered or
          approved.
        </p>
      </section>
      <section>
        <h2>Law and disputes</h2>
        <p>These terms are governed by the laws of India. Courts at [city] have jurisdiction.</p>
      </section>
      <section>
        <h2>Changes and contact</h2>
        <p>
          When these terms change in a way that matters, the version above changes and YuCampus asks everyone to accept
          them again at their next sign-in. Questions: [support email address].
        </p>
      </section>
    </LegalLayout>
  );
}
