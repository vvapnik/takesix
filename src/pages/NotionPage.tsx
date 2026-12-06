import { SiteHeader } from '../shared/SiteHeader'
import { SiteFooter } from '../shared/SiteFooter'
import { CodeBlock } from '../shared/CodeBlock'

// A diagram in a Notion page. Notion gives no blocks to third parties; its
// Embed block shows any web page in a frame, so the view page (/view/) is the
// way in. Written from Notion's docs and the view page's own checks; not yet
// tried in a Notion workspace (no limit on link length is documented there).

const VIEW_SRC = `https://takesix.vapnik.de/view/?src=https://github.com/acme/shop/blob/main/docs/architecture.takesix.json`

const SECTIONS = [
  ['steps', 'Four steps'],
  ['size', 'Height'],
  ['big', 'Big diagrams'],
  ['change', 'Changing the diagram'],
  ['notes', 'Theme, mobile, privacy'],
] as const

export function NotionPage() {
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
          <p className="kicker">Notion</p>
          <h1>A diagram in a Notion page</h1>
          <p className="lead">
            Notion’s Embed block shows a web page inside your page. Give it a link to the TakeSix{' '}
            <a href="/view/">view page</a> and readers click into blocks right in Notion. Nothing to install, no
            account anywhere else.
          </p>

          <h2 id="steps">Four steps</h2>
          <ol>
            <li>
              Make a diagram: ask <a href="/agents/">your AI agent</a> for one, or draw it in{' '}
              <a href="/editor/">the editor</a>. An agent’s <code>.takesix.json</code> file opens in the editor too.
            </li>
            <li>
              In the editor, choose <strong>Save → View link</strong>. The link now holds the whole diagram.
            </li>
            <li>
              In Notion, type <code>/embed</code>, choose <strong>Embed</strong>, paste the link and press{' '}
              <strong>Embed link</strong>. Pasting the link on an empty line works too: pick{' '}
              <strong>Embed</strong> in the menu that appears, not Bookmark.
            </li>
            <li>Drag the bottom edge of the block to give the diagram room. Done.</li>
          </ol>
          <p>
            A diagram already shown on the view page has the same link in its own menu:{' '}
            <strong>Copy view link</strong>. It opens the screen you are on.
          </p>

          <h2 id="size">Height</h2>
          <p>
            The diagram fits its blocks into the frame it gets. Make the block at least 520 pixels tall: lower than
            that, the diagram scrolls inside the frame. Full width (the page’s <strong>Full width</strong> option)
            gives six blocks the most room.
          </p>

          <h2 id="big">Big diagrams</h2>
          <p>
            The view link is about a third of the JSON’s size, so most diagrams fit. When the editor says the diagram
            is too big for a link, or Notion refuses a long link, keep the file on the web and link to it instead.
            A file page on GitHub works as it is:
          </p>
          <CodeBlock code={VIEW_SRC} label="URL" />
          <p>
            The reader’s browser fetches the file, so the server must allow it: GitHub raw files and gists do. A
            private repository does not, as the browser has no access to it.
          </p>

          <h2 id="change">Changing the diagram</h2>
          <p>
            A link with the diagram inside is a snapshot. To change the diagram, open the embedded block with{' '}
            <strong>Open in the editor</strong> from its menu, edit it, take a new view link, then delete the old
            block and embed the new link.
          </p>
          <p>
            With a <code>?src=</code> link the page always shows the file as it is now: push a new version and
            Notion shows it on the next load (GitHub may take a few minutes to serve the new file).
          </p>

          <h2 id="notes">Theme, mobile, privacy</h2>
          <ul>
            <li>
              <strong>Theme.</strong> The diagram follows the reader’s system setting, as Notion does by default. Add{' '}
              <code>&amp;theme=dark</code> or <code>&amp;theme=light</code> before the <code>#</code> to fix it:{' '}
              <code>…/view/?theme=dark#takesix=…</code>.
            </li>
            <li>
              <strong>Mobile.</strong> On a phone the diagram works with taps: tap a block to open it, and the
              breadcrumb to go back. If an app does not show the embed, the same link opens in the phone’s browser.
            </li>
            <li>
              <strong>Privacy.</strong> The diagram travels in the part of the link after <code>#</code>, which
              browsers do not send to the TakeSix server. The link is stored in your Notion page like any other
              link, and anyone who can read the page can read the diagram. The view page has no analytics.
            </li>
          </ul>

          <p className="doc-next">
            Other ways to show a diagram, on your own site or in docs: <a href="/embed/">Embed</a>.
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
