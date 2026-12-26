import { ExamplePage } from './ExamplePage'

export function PresentationPage() {
  return (
    <ExamplePage
      name="presentation"
      heading="A talk you can click through"
      intro={
        <p>
          A talk as a TakeSix diagram: four parts on one screen, each a drawing that opens into its slides. Start{' '}
          <strong>Journeys → The talk</strong> and move with Space and the arrow keys, or with a clicker; the N key
          shows the speaker notes. After the talk, people open the same diagram and read it at their own pace, with
          the full text behind each drawing.
        </p>
      }
      prompt="Turn the notes for my talk into a TakeSix presentation: a drawing for each part, each part opening into its slides, the full text in the details, and a journey through the talk with speaker notes."
    />
  )
}
