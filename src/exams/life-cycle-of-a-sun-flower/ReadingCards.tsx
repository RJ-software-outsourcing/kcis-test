import { art } from './pictures'

const spreads = [
  {
    heading: 'Sunflower Seeds',
    pages: '62–63',
    pictures: [art.seed, art.sprout],
    text: [
      'How do sunflowers grow?',
      'Sunflowers grow from the seeds of the sunflower plant.',
      'Sunflower seeds need sunlight, soil, water, and warmth.',
      'Then they sprout.',
    ],
  },
  {
    heading: 'Growing',
    pages: '64–65',
    pictures: [art.seedling, art.bud],
    text: [
      'Stems peek out on top of the soil.',
      'Small leaves grow on the stems.',
      'Stems fill with more leaves and branches.',
      'Flower buds form on the branches.',
      'Then the buds open.',
    ],
  },
  {
    heading: 'Sunflowers!',
    pages: '66–67',
    pictures: [art.flower, art.fall],
    text: [
      'Sunflowers bloom.',
      'They move to face the sun.',
      'Seeds form inside the flowers.',
      'In fall, sunflowers bend and their seeds scatter.',
    ],
  },
  {
    heading: 'Starting Over',
    pages: '68–69',
    pictures: [art.flower],
    text: [
      'Next year, new sunflowers grow.',
      'The life cycle continues.',
    ],
  },
]

function Spread({ page }: { page: typeof spreads[number] }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-amber-200 bg-white">
      <div className="flex items-baseline justify-between gap-3 bg-amber-50 px-5 py-3 text-amber-950">
        <h3 className="text-2xl font-bold">{page.heading}</h3>
        <span className="text-lg">pp. {page.pages}</span>
      </div>
      <div className="flex justify-evenly pt-4">
        {page.pictures.map((image) => (
          <img key={image.src} {...image} className="h-36 w-2/5 object-contain" />
        ))}
      </div>
      <div className="space-y-2 p-5 text-2xl leading-relaxed">
        {page.text.map((line) => <p key={line}>{line}</p>)}
      </div>
    </article>
  )
}

export const Seeds = () => <Spread page={spreads[0]} />
export const Growing = () => <Spread page={spreads[1]} />
export const Sunflowers = () => <Spread page={spreads[2]} />
export const StartingOver = () => <Spread page={spreads[3]} />

function Glossary() {
  return (
    <dl className="space-y-3 px-4 pb-4 text-xl leading-relaxed">
      {Object.entries({
        branch: 'the part of the plant or tree that grows out of the main stem like an arm',
        'life cycle': 'the stages in the life of a plant that include sprouting, reproducing, and dying',
        scatter: 'to be thrown or to fall over a wide area',
        seed: 'the part of a flowering plant that can grow into a new plant',
        soil: 'the dirt where plants grow; most plants get their food and water from the soil',
        sprout: 'to grow, appear, or develop quickly',
        stem: 'the long main part of a plant that makes leaves',
      }).map(([word, meaning]) => (
        <div key={word}>
          <dt className="inline font-bold text-emerald-900">{word}</dt>
          <dd className="inline"> — {meaning}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Reader() {
  return (
    <details className="mt-3 rounded-2xl border border-emerald-200 bg-white">
      <summary className="min-h-12 cursor-pointer px-5 py-3 font-semibold text-emerald-900">
        Read the whole text and glossary
      </summary>
      <div className="space-y-4 p-4">
        <h2 className="text-2xl font-bold">The Life Cycle of a Sunflower</h2>
        <p>by Linda Tagliaferro · Informational Text</p>
        <div className="grid gap-4 lg:grid-cols-2">
          {spreads.map((page) => <Spread key={page.pages} page={page} />)}
        </div>
        <h3 className="text-2xl font-bold">How Sunflowers Grow · p. 70</h3>
        <Stages />
        <h3 className="text-2xl font-bold">Glossary · p. 71</h3>
        <Glossary />
      </div>
    </details>
  )
}

export function LookBack() {
  return (
    <div className="space-y-2">
      <h3 className="text-2xl font-bold">The Life Cycle of a Sunflower</h3>
      <p className="text-xl text-slate-600">by Linda Tagliaferro</p>
      {spreads.map((page) => (
        <details key={page.pages} name="look-back" className="rounded-xl border border-emerald-200 bg-white">
          <summary className="min-h-12 cursor-pointer px-4 py-3 text-xl font-semibold text-emerald-900">
            {page.heading} · pp. {page.pages}
          </summary>
          <div className="space-y-2 px-4 pb-4 text-xl leading-relaxed">
            {page.text.map((line) => <p key={line}>{line}</p>)}
          </div>
        </details>
      ))}
      <details name="look-back" className="rounded-xl border border-emerald-200 bg-white">
        <summary className="min-h-12 cursor-pointer px-4 py-3 text-xl font-semibold text-emerald-900">
          Glossary · p. 71
        </summary>
        <Glossary />
      </details>
    </div>
  )
}

function Stages({ missing = false }: { missing?: boolean }) {
  const pictures = missing
    ? [null, art.sprout, art.seedling, art.bud, null]
    : [art.seed, art.sprout, art.bud, art.flower]
  return (
    <ol className="mx-auto flex max-w-2xl items-center gap-1 rounded-2xl border border-emerald-200 bg-white px-2 py-5">
      {pictures.map((image, i) => (
        <li key={i} className="flex min-w-0 flex-1 items-center gap-1 last:flex-none last:basis-1/6">
          {image ? (
            <img className="aspect-square min-w-0 flex-1 object-contain" {...image} />
          ) : (
            <span className="flex aspect-square flex-1 items-center justify-center rounded-full border-2 border-dashed border-emerald-600 text-2xl font-bold text-emerald-900">{i ? 'B' : 'A'}</span>
          )}
          {i < pictures.length - 1 && <span aria-hidden className="text-xl text-emerald-700">→</span>}
        </li>
      ))}
    </ol>
  )
}

export const MissingStages = () => <Stages missing />
