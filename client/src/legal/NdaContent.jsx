import { Link } from "react-router-dom";

const NdaContent = ({onClose}) => (
  <div className="space-y-5 text-sm leading-relaxed text-text-muted">
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-main">
      Mutual Non-Disclosure Agreement (NDA)
    </p>

    <section>
      <h3 className="mb-2 font-bold text-text-main">What is an NDA?</h3>
      <p>
        A Non-Disclosure Agreement is a legal contract that protects confidential
        information shared between two parties during project discussions. It
        ensures that ideas, technical specifications, source code, and business
        details remain private and cannot be used or disclosed without permission.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">When do I sign one?</h3>
      <p>
        I sign a mutual NDA before starting any conversation involving sensitive
        information, such as:
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>Unreleased product ideas or startup concepts.</li>
        <li>Proprietary business logic or internal workflows.</li>
        <li>Access to private repositories, APIs, or credentials.</li>
        <li>Enterprise projects requiring formal legal protection.</li>
      </ul>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">What does it cover?</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>Definition of confidential information.</li>
        <li>Permitted use and obligations of both parties.</li>
        <li>Standard exceptions (publicly available or independently developed info).</li>
        <li>Duration of confidentiality obligations.</li>
        <li>Return or destruction of materials upon request.</li>
      </ul>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">How it works</h3>
      <p>
        Every NDA is personalized with the client's legal details, project scope,
        and applicable jurisdiction. I do not publish a generic downloadable
        version because final documents must be signed by both parties.
      </p>
      <p className="mt-3">
        If you need a copy for review or want to start the process, reach out
        and I'll send you the template within 24 hours.
      </p>
    </section>

    <div className="pt-2">
      <Link
        to="/contact"
        onClick={onClose}
        className="inline-flex items-center justify-center rounded-xl bg-brand-main px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-hover"
      >
        Request NDA template
      </Link>
    </div>
  </div>
);

export default NdaContent;