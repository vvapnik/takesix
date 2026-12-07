import { useEffect, type DetailedHTMLProps, type HTMLAttributes } from 'react'
import { SiteHeader } from '../shared/SiteHeader'
import { SiteFooter } from '../shared/SiteFooter'
import { CodeBlock } from '../shared/CodeBlock'
import { EXAMPLES } from '../examples'

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'take-six': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & { src?: string; theme?: string; view?: string; menu?: boolean }
    }
  }
}

// How to put a diagram on another page without React: an <iframe> with a
// self-contained HTML file, the <take-six> web component from a CDN, or a
// link to the view page (/view/) for places that take only a link.

const REACT = 'https://github.com/vvapnik/takesix-react'
const ELEMENT_URL = 'https://cdn.jsdelivr.net/npm/@takesix/react@1/dist/element.js'

// The live example below is the real element from the CDN, as a reader's page would load it
const DEMO_JSON = JSON.stringify(EXAMPLES.architecture).replace(/</g, '\\u003c')

function useElementScript() {
  useEffect(() => {
    if (customElements.get('take-six') || document.querySelector(`script[src="${ELEMENT_URL}"]`)) return
    const script = document.createElement('script')
    script.src = ELEMENT_URL
    script.defer = true
    document.head.append(script)
  }, [])
}

const BUILD = `npx @takesix/react build architecture.takesix.json   # writes architecture.html`

const IFRAME = `<iframe
  src="/diagrams/architecture.html"
  title="Architecture of the shop"
  style="width: 100%; height: 480px; border: 0"
></iframe>`

const ELEMENT = `<script src="${ELEMENT_URL}" defer></script>

<take-six src="/diagrams/architecture.takesix.json"></take-six>`

const INLINE = `<take-six theme="dark" view="in=api" style="height: 600px">
  <script type="application/json">
    { "takesix": "1.2", "title": "Online shop", "blocks": [ … ] }
  </script>
</take-six>`

const VIEW_SRC = `https://takesix.vapnik.de/view/?src=https://github.com/acme/shop/blob/main/docs/architecture.takesix.json`

const VIEW_IFRAME = `<iframe
  src="https://takesix.vapnik.de/view/?src=https://example.com/architecture.takesix.json&theme=dark#in=api"
  title="Architecture of the shop"
  style="width: 100%; height: 520px; border: 0"
></iframe>`

const DOCUSAURUS_CONFIG = `import remarkTakeSix from '@takesix/docusaurus/remark'

export default {
  presets: [['classic', { docs: { remarkPlugins: [remarkTakeSix] } }]],
}`

const DOCUSAURUS_MDX = `import TakeSix from '@takesix/docusaurus/TakeSix'

<TakeSix src="/diagrams/architecture.takesix.json" height={600} />`

const STYLE = `take-six {
  height: 70vh;
  border: 1px solid #d9dee5;
  border-radius: 12px;
}`

const SECTIONS = [
  { id: 'choose', title: 'Which one' },
  { id: 'iframe', title: 'An iframe' },
  { id: 'element', title: 'The <take-six> element' },
  { id: 'attributes', title: 'Attributes' },
  { id: 'size', title: 'Size and style' },
  { id: 'link', title: 'A link' },
  { id: 'docusaurus', title: 'Docusaurus' },
  { id: 'react', title: 'In a React app' },
]

export function EmbedPage() {
  useElementScript()
  return (
    <div className="page">
      <SiteHeader />
      <main className="doc-layout">
        <nav className="toc" aria-label="On this page">
          <p>On this page</p>
          <ol>
            {SECTIONS.map(s => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="doc">
          <p className="kicker">Embed</p>
          <h1>Put a diagram on your page</h1>
          <p className="lead">
            A TakeSix diagram works on any web page: documentation, a blog, a wiki, an internal portal. The page does
            not need React or a build step. Readers click into blocks right there, without leaving the page.
          </p>

          <h2 id="choose">Which one</h2>
          <ul>
            <li>
              <strong>An iframe</strong> with a self-contained HTML file: nothing to load from elsewhere, works even
              where scripts on the page are not allowed. One file per diagram.
            </li>
            <li>
              <strong>The <code>{'<take-six>'}</code> element</strong>: one script, then a tag per diagram that reads
              the <code>.takesix.json</code> file directly. Best when you keep the JSON next to your docs and update it
              often.
            </li>
            <li>
              <strong>A link</strong> to the <a href="/view/">view page</a>: for places that take a link but no
              script or file, such as notes apps and wikis that embed web pages, chats or a README.
            </li>
          </ul>

          <h2 id="iframe">An iframe</h2>
          <p>
            Turn the JSON into one HTML file with the viewer inside. It opens without a server or network, so any
            static host serves it:
          </p>
          <CodeBlock code={BUILD} />
          <p>
            The editor makes the same file: <strong>Save as HTML</strong> in the menu of{' '}
            <a href="/editor/">the editor</a>. Put the file next to your page and embed it:
          </p>
          <CodeBlock code={IFRAME} label="HTML" />
          <p>
            To open the diagram at one block, add its address to the link: <code>architecture.html#in=api</code>.
            “Copy link to this screen” in the diagram’s menu gives such a link.
          </p>

          <h2 id="element">The {'<take-six>'} element</h2>
          <p>
            Load the script once, from npm through the jsDelivr CDN (or unpkg). <code>@1</code> keeps you on version 1
            with its fixes; pin an exact version such as <code>@1.3.0</code> if you prefer. Then each{' '}
            <code>{'<take-six>'}</code> tag shows a diagram:
          </p>
          <CodeBlock code={ELEMENT} label="HTML" />
          <p>This is such an element, with the architecture example inside it. Click a block:</p>
          <figure className="embed-demo">
            <take-six menu>
              <script type="application/json" dangerouslySetInnerHTML={{ __html: DEMO_JSON }} />
            </take-six>
          </figure>
          <p>
            The file in <code>src</code> is fetched by the browser, so it must be on the same site or served with CORS
            (GitHub raw files are). The document can also sit inside the tag, which needs no extra request:
          </p>
          <CodeBlock code={INLINE} label="HTML" />
          <p>
            The diagram lives in a shadow root: your page’s CSS does not change the diagram, and the diagram’s CSS
            does not touch your page. Several diagrams on one page work independently. A diagram that cannot be shown
            says why in its own box.
          </p>

          <h2 id="attributes">Attributes</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Attribute</th>
                  <th>What it does</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>src</code></td>
                  <td>URL of the <code>.takesix.json</code> file. Without it, the element reads the <code>{'<script type="application/json">'}</code> inside it.</td>
                </tr>
                <tr>
                  <td><code>theme</code></td>
                  <td><code>auto</code> (the reader’s system setting, default), <code>light</code> or <code>dark</code>.</td>
                </tr>
                <tr>
                  <td><code>view</code></td>
                  <td>
                    The screen to open: <code>in=api</code> opens the block <code>api</code>, <code>at=api</code>{' '}
                    shows its level with the block highlighted. Without it, a link like{' '}
                    <code>page.html#in=api</code> opens the diagram that has that block.
                  </td>
                </tr>
                <tr>
                  <td><code>menu</code></td>
                  <td>Shows the diagram’s menu: open in the editor, copy a link, save as JSON.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Change an attribute from a script and the diagram follows: a new <code>src</code> loads a new file.</p>

          <h2 id="size">Size and style</h2>
          <p>
            The element is a block 30rem tall. Set its height, border or margins like any other element; the diagram
            fits its blocks into whatever room it gets:
          </p>
          <CodeBlock code={STYLE} label="CSS" />

          <h2 id="link">A link</h2>
          <p>
            The view page <code>takesix.vapnik.de/view/</code> shows one diagram, read-only, filling the window or the
            frame it is embedded in. It takes the diagram from the link in one of two ways.
          </p>
          <p>
            <strong>The diagram inside the link.</strong> In <a href="/editor/">the editor</a>, choose{' '}
            <strong>Save → View link</strong>. The diagram is packed into the part of the link after <code>#</code>,
            which browsers never send to a server: nothing is uploaded or stored anywhere. The link is about a third
            of the JSON’s size; diagrams whose link would pass 100 000 characters need a file instead.
          </p>
          <p>
            <strong>A file anywhere on the web.</strong> Put the file’s URL after <code>?src=</code>. A link to a file
            page on GitHub works as it is, the page reads the raw file:
          </p>
          <CodeBlock code={VIEW_SRC} label="URL" />
          <p>
            As with the element, the file is fetched by the reader’s browser, so the server must allow it (CORS):
            GitHub raw files and gists do. Add <code>&amp;theme=light</code> or <code>&amp;theme=dark</code> to fix the
            theme, and <code>#in=api</code> to open a block. The page has no analytics and loads no fonts from
            elsewhere. Where a page can hold an iframe but not your files, embed the link:
          </p>
          <CodeBlock code={VIEW_IFRAME} label="HTML" />

          <h2 id="docusaurus">Docusaurus</h2>
          <p>
            <a href="https://github.com/vvapnik/takesix-docusaurus">@takesix/docusaurus</a> works with the static
            build: the page is rendered with an empty box of the right size and the diagram appears in the browser,
            in the site’s light or dark mode. Install it with <code>npm install @takesix/docusaurus</code> and add its
            remark plugin, so <code>```takesix</code> code blocks become diagrams:
          </p>
          <CodeBlock code={DOCUSAURUS_CONFIG} label="docusaurus.config.js" />
          <p>
            For a file in <code>static/</code> or next to the page, use the component in MDX. It also takes{' '}
            <code>document</code> for an imported JSON file:
          </p>
          <CodeBlock code={DOCUSAURUS_MDX} label="MDX" />

          <h2 id="react">In a React app</h2>
          <p>
            Use the component itself from <a href={REACT}>@takesix/react</a>: it shares React with your app and lets
            you control the screen on display, the theme and editing from code.
          </p>

          <p className="doc-next">
            No diagram yet? Ask <a href="/agents/">your AI agent</a> for one, or build it in{' '}
            <a href="/editor/">the editor</a>. The format is explained in <a href="/format/">plain words</a>.
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
