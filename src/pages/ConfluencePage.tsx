import { SiteHeader } from '../shared/SiteHeader'
import { SiteFooter } from '../shared/SiteFooter'

// The Confluence Cloud app: what it does, how to install it, and the privacy
// policy, terms and support links that its Atlassian Marketplace listing
// points to (#privacy, #terms, #support). Keep those anchors stable.

const REPO = 'https://github.com/vvapnik/takesix-confluence'
const UPDATED = '5 December 2026'

const SECTIONS = [
  ['install', 'Install'],
  ['use', 'Use'],
  ['privacy', 'Privacy policy'],
  ['terms', 'Terms of use'],
  ['support', 'Support'],
] as const

export function ConfluencePage() {
  return (
    <div className="page">
      <SiteHeader />
      <main className="doc-layout">
        <nav className="toc" aria-label="On this page">
          <p>On this page</p>
          <ol>
            {SECTIONS.map(([id, title]) => (
              <li key={id}>
                <a href={`#${id}`}>{title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="doc">
          <p className="kicker">Confluence</p>
          <h1>TakeSix for Confluence</h1>
          <p className="lead">
            A Confluence Cloud macro that shows a TakeSix diagram on a page: at most six blocks per screen, and any block opens into up to six
            more. The diagram is stored in the page itself and never leaves Confluence.
          </p>

          <section>
            <h2 id="install">Install</h2>
            <p>
              A Confluence site admin installs the app from the Atlassian Marketplace: search for “TakeSix” under Apps → Explore more apps. The
              app is free and asks for no permissions.
            </p>
            <p>
              Teams that do not install third-party apps can run their own copy: the source is on <a href={REPO}>GitHub</a>, and its README
              shows how to deploy it with the Forge CLI under your own Atlassian account.
            </p>
          </section>

          <section>
            <h2 id="use">Use</h2>
            <ol>
              <li>
                Make a diagram: ask an AI agent with the TakeSix skill (see <a href="/agents/">the guide</a>), or draw one in{' '}
                <a href="/editor/">the editor</a> and save it as <code>.takesix.json</code>.
              </li>
              <li>
                In a Confluence page, type <code>/TakeSix</code> and choose <strong>TakeSix diagram</strong>.
              </li>
              <li>Paste the JSON, or load it from the file. The settings check it before saving.</li>
              <li>Publish the page. Readers click a block to open it, and the breadcrumb to go back.</li>
            </ol>
            <p>
              By default the macro grows to fit the diagram; a fixed height is an option. To change the diagram, edit the macro and paste the
              new version: Confluence keeps the page history.
            </p>
          </section>

          <section>
            <h2 id="privacy">Privacy policy</h2>
            <p>
              <em>Last updated {UPDATED}.</em> This policy covers the TakeSix for Confluence app. It is published by the author of TakeSix,{' '}
              <a href="https://github.com/vvapnik">vvapnik</a> on GitHub.
            </p>
            <h3>What the app stores</h3>
            <p>
              The diagram you paste is saved in the configuration of the macro, which is part of the Confluence page. It is stored by Atlassian,
              in your Confluence site, under your agreement with Atlassian, and it is visible to the people who can see the page. The app has no
              storage of its own.
            </p>
            <h3>What the app sends, and where</h3>
            <p>
              Nothing. The app runs on Atlassian’s Forge platform and qualifies for Atlassian’s <em>Runs on Atlassian</em> program: it makes no
              requests outside Atlassian, uses no analytics or tracking, sets no cookies and asks for no Atlassian permissions (scopes). The
              publisher receives no data about your site, your pages or your users.
            </p>
            <h3>What Atlassian provides</h3>
            <p>
              Atlassian hosts the app and may show the publisher aggregated technical data that Forge collects, such as the number of installations
              and error counts. Atlassian’s handling of data is described in the{' '}
              <a href="https://www.atlassian.com/legal/privacy-policy">Atlassian Privacy Policy</a>.
            </p>
            <h3>This website</h3>
            <p>
              takesix.vapnik.de, where this policy lives, counts visits with Cloudflare Web Analytics, which uses no cookies and collects no
              personal data. It is separate from the app.
            </p>
            <h3>Changes and questions</h3>
            <p>
              Changes to this policy are published on this page with a new date. Questions go to the <a href="#support">support</a> address below.
            </p>
          </section>

          <section>
            <h2 id="terms">Terms of use</h2>
            <p>
              <em>Last updated {UPDATED}.</em>
            </p>
            <ul>
              <li>
                The app is free. Its source code is open under the <a href={`${REPO}/blob/main/LICENSE`}>MIT license</a>, which also covers your
                use of the app.
              </li>
              <li>
                The app is provided “as is”, without warranty of any kind. The publisher is not liable for any claim, damages or other liability
                arising from its use, as the MIT license says in full.
              </li>
              <li>
                Your diagrams are yours. The app does not receive them; they stay in your Confluence site under your agreement with Atlassian.
              </li>
              <li>Installing the app through the Atlassian Marketplace is also subject to Atlassian’s Marketplace terms.</li>
              <li>The publisher may update or withdraw the app. Changes to these terms are published on this page with a new date.</li>
            </ul>
          </section>

          <section>
            <h2 id="support">Support</h2>
            <p>
              Report problems and ask questions in <a href={`${REPO}/issues`}>GitHub issues</a>. Please do not paste diagrams with confidential
              content there: the issues are public.
            </p>
          </section>

          <p className="doc-next">
            More about TakeSix: <a href="/faq/">FAQ</a> · <a href="/format/">the format</a> · <a href="/embed/">other ways to embed</a>.
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
