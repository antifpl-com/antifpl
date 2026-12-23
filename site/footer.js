/* footer.js — the legal footer shared by every page.
   Add this line just before </body> on each page:
       <script src="footer.js"></script>
   It replaces any <footer> the page already has. */
(function () {
  // Fill these in once the company is registered, e.g.
  // 'Example Ltd. Registered in Ireland, company number 000000. Registered office: ...'
  const COMPANY = '';
  // Stays false until every yellow blank in about, privacy and terms is filled in.
  // While false, the footer shows the disclaimer and a contact email only.
  const LEGAL_READY = false;

  const old = document.querySelector('footer');
  if (old) old.remove();

  const f = document.createElement('footer');
  f.style.cssText = 'display:block;max-width:900px;margin:48px auto 0;padding-top:16px;' +
    'border-top:1px solid #e0e0e0;font-size:0.8rem;line-height:1.6;color:#666';
  const link = (href, text) => `<a href="${href}" style="color:#111;margin-right:18px;display:inline-block;padding:4px 0">${text}</a>`;
  f.innerHTML =
    '<nav aria-label="Site information" style="margin-bottom:8px">' +
      (LEGAL_READY
        ? link('about.html', 'About') + link('about.html#contact', 'Contact') +
          link('privacy.html', 'Privacy') + link('terms.html', 'Terms')
        : link('mailto:contact@antifpl.com', 'Contact')) +
    '</nav>' +
    '<p style="margin:0 0 6px">antifpl is an independent, unofficial fan site. It is not affiliated with, endorsed by or ' +
    'sponsored by the Premier League, Fantasy Premier League or any football club. Their names and trade marks ' +
    'belong to their respective owners.</p>' +
    `<p style="margin:0">&copy; ${new Date().getFullYear()} antifpl. Original site content only.</p>`;
  if (COMPANY) {
    const p = document.createElement('p');
    p.style.margin = '6px 0 0';
    p.textContent = COMPANY;
    f.appendChild(p);
  }
  document.body.appendChild(f);
})();
