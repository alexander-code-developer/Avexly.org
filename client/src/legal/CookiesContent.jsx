const CookiesContent = () => (
  <div className="space-y-5 text-sm leading-relaxed text-text-muted">
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-main">
      Last updated: January 2025
    </p>

    <section>
      <h3 className="mb-2 font-bold text-text-main">1. What Are Cookies</h3>
      <p>
        Cookies are small text files stored on your device by websites you visit.
        They are commonly used to remember preferences, keep sessions active, and
        analyze site traffic.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">2. Cookies We Use</h3>
      <p>
        <strong>This website does not use tracking cookies, advertising cookies,
        or analytics cookies.</strong> I do not collect behavioral data, build user
        profiles, or share data with advertising networks.
      </p>
      <p className="mt-3">
        The technologies used to build this site (React, Vite, Framer Motion,
        Tailwind CSS, and React Icons) are bundled into the site's own code and
        do not set cookies or perform tracking.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">3. Third-Party Services</h3>
      <p>
        Contact messages sent through this site are delivered via a third-party
        email service (Brevo) over SMTP. Brevo processes email delivery metadata
        (such as send time and delivery status) to deliver the message, but it
        does not set cookies in your browser through this site.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">4. Managing Cookies</h3>
      <p>
        You can configure your browser to block or delete cookies at any time.
        Since this site does not rely on cookies for core functionality, blocking
        them will not affect your experience.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">5. Changes to This Policy</h3>
      <p>
        I may update this Cookie Policy if the site's functionality changes (for
        example, if analytics or embedded third-party content is added). The
        "Last updated" date will reflect the most recent change.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">6. Contact</h3>
      <p>
        For questions about this Cookie Policy, contact me at{' '}
        <a
          href="mailto:alexander.code.developer@gmail.com"
          className="font-semibold text-brand-main hover:underline"
        >
          alexander.code.developer@gmail.com
        </a>.
      </p>
    </section>
  </div>
);

export default CookiesContent;