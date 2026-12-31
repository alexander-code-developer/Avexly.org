import { Link } from "react-router-dom";
const ServiceAgreementContent = ({onClose}) => (
  <div className="space-y-5 text-sm leading-relaxed text-text-muted">
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-main">
      Service Agreement
    </p>

    <section>
      <h3 className="mb-2 font-bold text-text-main">What is the Service Agreement?</h3>
      <p>
        The Service Agreement is the contract that defines the relationship
        between the client and me for a specific project. It establishes what
        will be delivered, how much it costs, when it will be delivered, and who
        owns the resulting work.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">What does it include?</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>
          <strong>Scope of work:</strong> features, deliverables, and technical
          requirements agreed upon.
        </li>
        <li>
          <strong>Timeline and milestones:</strong> key dates, review points, and
          delivery stages.
        </li>
        <li>
          <strong>Payment terms:</strong> total price, schedule (e.g., 50/50,
          monthly installments), and accepted payment methods.
        </li>
        <li>
          <strong>Intellectual property:</strong> ownership of code, designs, and
          deliverables is transferred to the client upon full payment, unless
          otherwise agreed.
        </li>
        <li>
          <strong>Revisions and support:</strong> number of revision rounds
          included and post-launch support period.
        </li>
        <li>
          <strong>Limitation of liability:</strong> responsibilities of both
          parties in case of delays, changes, or issues.
        </li>
        <li>
          <strong>Termination:</strong> conditions under which either party can
          end the project and how partial work is handled.
        </li>
      </ul>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">When is it used?</h3>
      <p>
        For any project beyond a simple one-off task — SaaS platforms, custom
        web applications, NFC integrations, or long-term development work. For
        small projects, a short written proposal or quote may be sufficient.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">How it works</h3>
      <p>
        The agreement is tailored to each project. I do not publish a generic
        downloadable version because every contract must reflect the actual
        scope, pricing, and legal details of the engagement.
      </p>
      <p className="mt-3">
        If you want to review the template before starting, contact me and I'll
        send it to you.
      </p>
    </section>
 <div className="flex flex-wrap gap-3 pt-2">
      <Link
        to="/contact"
        onClick={onClose}
        className="inline-flex items-center justify-center rounded-xl bg-brand-main px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-hover"
      >
        Request template
      </Link>
      <Link
        to="/contact"
        onClick={onClose}
        className="inline-flex items-center justify-center rounded-xl border border-border-main bg-bg-base px-6 py-3 text-sm font-bold text-text-main transition-colors hover:border-border-hover hover:bg-bg-elevated"
      >
        Start a project
      </Link>
    </div>
  </div>
);

export default ServiceAgreementContent;