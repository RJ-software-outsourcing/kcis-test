import classroom from './images/classroom.webp'
import ocean from './images/ocean.webp'
import rose from './images/rose-and-the-guard.webp'
import seasons from './images/seasons.webp'

export function RoseDialogue() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-amber-200 bg-amber-50">
      <img src={rose} width={1080} height={608} alt="A guard on the left greets Rose outside a building." />
      <figcaption className="space-y-3 p-4 text-xl leading-relaxed">
        <p><b>Guard</b> · What’s your name? How can I help you? What’s your friend’s name?</p>
        <p><b>Rose</b> · My name is Rose. I want to visit my friend. Amy is my friend. Thanks!</p>
      </figcaption>
    </figure>
  )
}

export function ClassroomDialogue() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50">
      <img src={classroom} width={1080} height={608} alt="Ms. Lin stands by the board. Miffy raises her hand." />
      <figcaption className="space-y-2 p-4 text-xl leading-relaxed">
        <p><b>Ms. Lin</b> · How does a caterpillar change?</p>
        <p><b>Miffy</b> · A caterpillar turns into a butterfly.</p>
        <p><b>Ms. Lin</b> · What color do leaves turn in fall?</p>
      </figcaption>
    </figure>
  )
}

export function OceanScene() {
  return <img className="w-full rounded-2xl" src={ocean} width={1080} height={720} alt="Striped fish and a sea turtle swim above a red crab and seaweed." />
}

export function SeasonScenes() {
  return <img className="w-full rounded-2xl" src={seasons} width={1080} height={720} alt="Top row: a bear digs in fall, then sleeps in its den in winter. Bottom row: a brown fox in the dirt, then a white fox in the snow." />
}

function Verse({ title, credit, stanzas }: { title: string; credit: string; stanzas: string[] }) {
  return (
    <article className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-slate-900">
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-1 text-lg text-slate-600">{credit}</p>
      {stanzas.map((stanza) => (
        <p key={stanza} className="mt-4 text-2xl leading-relaxed whitespace-pre-line">{stanza}</p>
      ))}
    </article>
  )
}

export function NurseryRhyme() {
  return <Verse title="Hickory, Dickory, Dock" credit="Traditional rhyme · myView p. 130" stanzas={[
    'Hickory, dickory, dock,\nThe mouse ran up the clock;\nThe clock struck one,\nAnd down he run,\nHickory, dickory, dock.',
  ]} />
}

export function BearPoem() {
  return <Verse title="The Long Sleep" credit="Chitra Divakaruni · myView pp. 138–141" stanzas={[
    'When red leaves fall,\nI eat all day.\nThen dig my den—\nNo time to play.',
    'Full and happy,\nI sleep and sleep\nThrough winter’s chill\nAnd snowfalls deep.',
  ]} />
}

export function FoxPoem() {
  return <Verse title="Changes" credit="Chitra Divakaruni · myView pp. 142–145" stanzas={[
    'In spring and summer\nMy coat is brown.\nI blend with dirt.\nI burrow down.',
    'In icy winter\nMy coat turns white.\nIt’s hard to find me,\nDay or night.',
  ]} />
}

export function BothPoems() {
  return (
    <div className="space-y-3">
      <details className="rounded-2xl border border-amber-200 p-3">
        <summary className="min-h-12 cursor-pointer py-2 text-xl font-semibold">Read The Long Sleep</summary>
        <BearPoem />
      </details>
      <details className="rounded-2xl border border-amber-200 p-3">
        <summary className="min-h-12 cursor-pointer py-2 text-xl font-semibold">Read Changes</summary>
        <FoxPoem />
      </details>
    </div>
  )
}

export function PictureDetails() {
  return <div className="space-y-3"><SeasonScenes /><BothPoems /></div>
}
