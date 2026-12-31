const LegalNoticeContent = () => (
  <div className="space-y-5 text-sm leading-relaxed text-text-muted">
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-main">
      Last updated: January 2025
    </p>

    <section>
      <h3 className="mb-2 font-bold text-text-main">1. Site Ownership</h3>
      <p>
        This website and its contents are operated by <strong>Jesus Alexander Martinez Rivera</strong>,
        operating under the brand name <strong>Avexly</strong> ("I", "me", "my").
        The site is a personal portfolio and service showcase for software development,
        SaaS platforms, NFC integration, and related digital services.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">2. Purpose of the Site</h3>
      <p>
        The information published here is for informational and commercial purposes:
        to present services, showcase projects, and allow potential clients to contact me.
        Nothing on this site constitutes a binding offer or a guarantee of results.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">3. Intellectual Property</h3>
      <p>
        All content on this site — including but not limited to text, code, designs,
        graphics, logos, the "Avexly" brand, and visual assets — is the property of
        Jesus Alexander Martinez Rivera unless otherwise stated. You may not reproduce,
        distribute, or use any of it for commercial purposes without prior written permission.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">4. Portfolio & Client Work</h3>
      <p>
        Projects shown in the portfolio may include client work. Such work is displayed
        for demonstration purposes and may be subject to separate agreements with the
        respective clients. Any third-party trademarks mentioned belong to their owners.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">5. Third-Party Links</h3>
      <p>
        This site may link to third-party websites (e.g., GitHub, LinkedIn, YouTube).
        I am not responsible for the content, privacy practices, or availability of those sites.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">6. Limitation of Liability</h3>
      <p>
        The site is provided "as is". While I make reasonable efforts to keep the
        information accurate and the site available, I do not guarantee that it will be
        error-free, uninterrupted, or free of harmful components. I am not liable for any
        indirect or consequential damages arising from the use of this site.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">7. Changes to This Notice</h3>
      <p>
        I may update this Legal Notice at any time. The "Last updated" date will reflect
        the most recent change. Continued use of the site after changes means you accept
        the updated notice.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">8. Governing Law</h3>
      <p>
        This notice is governed by the laws of the United Mexican States. Any dispute
        related to this site shall be subject to the jurisdiction of the competent courts
        of the State of Hidalgo, Mexico.
      </p>
    </section>

    <section>
      <h3 className="mb-2 font-bold text-text-main">9. Contact</h3>
      <p>
        For questions about this Legal Notice, you can reach me at{' '}
        <a
          href="mailto:alexander.code.developer@gmail.com"
          className="font-semibold text-brand-main hover:underline"
        >
          alexander.code.developer@gmail.com
        </a>{' '}
        or through the contact page of this site.
      </p>
    </section>
  </div>
);

export default LegalNoticeContent;