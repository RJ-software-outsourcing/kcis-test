import { defineSection } from '../../../components/quiz/types'
import { choice, order, write } from '../../grade-1-midterm-1/helpers'
import { BearPoem, BothPoems, FoxPoem, NurseryRhyme, PictureDetails } from '../ReadingCards'

export const poetry = defineSection({
  id: 'poetry',
  title: 'Lines, rhyme, and rhythm',
  subtitle: 'Read a poem, find the rhymes, and clap the beat.',
  emoji: '📖',
  group: 'Poetry and reading skills',
  parts: [
    {
      source: 'myView pp. 130–131',
      title: 'Read the rhyme about the mouse and the clock.',
      aside: NurseryRhyme,
      items: [
        write('How is poetry different from informational text?', 'One answer is “Poetry is written in lines and can have a beat. Informational text gives facts.”', { lines: 3 }),
      ],
    },
    {
      source: 'myView p. 131 · Poetry Anchor Chart',
      title: 'Read the words and clap the beat.',
      items: [
        choice('Which word rhymes with “cat”?', 'rat', ['cut', 'cot']),
        choice('Say “The mouse ran up the clock.” Clap on “mouse,” “up,” and “clock.” What do the claps show?', 'the beat of the line', ['the number of lines', 'the words that rhyme']),
      ],
    },
    {
      title: 'Look and listen for patterns in the words.',
      items: [
        choice('What do you call one row of words in a poem?', 'a line', ['a page', 'a title']),
        choice('Which pair of words rhymes?', 'coat and boat', ['coat and cat', 'coat and cold']),
        choice('Tap your knees as you say “The fox ran up the hill.” What are you tapping?', 'the rhythm', ['the title', 'the rhyme']),
        choice('Read these lines.\nA fox ran by.\nA bird flew high.\nWhich words rhyme?', 'by and high', ['fox and flew', 'bird and ran']),
        write('Finish the line with a word that rhymes with “day.” The pups run out to ___.', 'One answer is “play.”'),
      ],
    },
  ],
})

export const longSleep = defineSection({
  id: 'long-sleep',
  title: 'The Long Sleep',
  subtitle: 'Follow the bear from falling leaves to deep snow.',
  emoji: '📖',
  group: 'Poetry and reading skills',
  readFirst: 'The Long Sleep, myView pp. 138–141',
  parts: [
    {
      source: 'LAW p. 22',
      title: 'Read the poem and choose the best answer.',
      aside: BearPoem,
      items: [
        choice('What does the bear do after eating all day?', 'It digs a den.', ['It plays with friends.', 'It sleeps near the trees.']),
        choice('Why does the bear sleep and sleep?', 'It is sleeping through the winter.', ['It is sick.', 'It wants to hide from friends.']),
        choice('What season is the poem mostly about?', 'winter', ['spring', 'summer']),
      ],
    },
    {
      source: 'LAW p. 22',
      title: 'Answer in complete sentences.',
      aside: BearPoem,
      items: [
        write('What makes this reading poetry?', 'It has a beat and rhyming words like “sleep” and “deep.”', { lines: 2 }),
        write('Have you ever seen snow? What was it like? If you have never seen snow, describe how you imagine it.', undefined, { lines: 3 }),
      ],
    },
    {
      source: 'myView pp. 139, 141',
      title: 'Read closely. Use words from the poem.',
      aside: BearPoem,
      items: [
        write('Read the first four lines aloud. Clap the beat. Write two words you clapped on.', 'For example, “day” and “play.” Other beats are possible.', { lines: 2 }),
        choice('Which line tells what the bear does when winter comes?', 'I sleep and sleep', ['I eat all day.', 'Then dig my den—']),
      ],
    },
    {
      source: 'LAW p. 26',
      title: 'Find one rhyme in the poem. Add one of your own.',
      aside: BearPoem,
      items: [
        write('Which words rhyme with “day”?', 'Two examples are “play” and “way.”', { lines: 2 }),
        write('Which words rhyme with “sleep”?', 'Two examples are “deep” and “sheep.”', { lines: 2 }),
      ],
    },
    {
      source: 'myView p. 153',
      title: 'Read The Long Sleep aloud and clap with a partner.',
      aside: BearPoem,
      items: [write('Clap the rhythm together. Write one line you clapped.', 'One line is “I eat all day.”', { lines: 2 })],
    },
    {
      title: 'Use clues from the poem.',
      aside: BearPoem,
      items: [
        order('What does the bear do first, next, and last?', ['It eats all day.', 'It digs its den.', 'It sleeps through winter.'], { vertical: true }),
        choice('Which words help you picture fall?', 'red leaves', ['snowfalls deep', 'winter’s chill']),
        choice('Why does the poet use “sleep” twice in one line?', 'To show that the bear sleeps a long time.', ['To show that two bears are sleeping.', 'To show that the bear wakes twice.']),
        write('Find a line that tells how the bear feels after eating.', '“Full and happy,”'),
      ],
    },
  ],
})

export const changes = defineSection({
  id: 'changes',
  title: 'Changes',
  subtitle: 'Look for clues about the fox in each season.',
  emoji: '📖',
  group: 'Poetry and reading skills',
  readFirst: 'Changes, myView pp. 142–145',
  parts: [
    {
      source: 'LAW p. 25',
      title: 'Read the poem and choose the best answer.',
      aside: FoxPoem,
      items: [
        choice('What color is the fox’s coat in spring and summer?', 'brown', ['white', 'black']),
        choice('Where does the fox burrow?', 'in the dirt', ['in a tree', 'in the snow']),
        choice('Why is this kind of fox hard to find in winter?', 'Its coat blends with the snow.', ['It sleeps in a cave all winter.', 'It runs very fast.']),
      ],
    },
    {
      source: 'LAW p. 25',
      title: 'Answer in complete sentences.',
      aside: FoxPoem,
      items: [
        write('What makes this reading a poem?', 'It is written in lines and has rhythm and rhyme.', { lines: 2 }),
        write('Is this poem fiction or nonfiction? How do you know?', 'It is nonfiction. It describes how a real arctic fox’s coat changes color.', { lines: 2 }),
      ],
    },
    {
      source: 'myView pp. 143, 145',
      title: 'Find the lines that give you clues.',
      aside: FoxPoem,
      items: [
        write('Find two lines in the first half that rhyme. Write them.', '“My coat is brown.” and “I burrow down.”', { lines: 2 }),
        write('Which line tells how the fox changes in winter?', '“My coat turns white.”', { lines: 2 }),
      ],
    },
    {
      source: 'myView p. 153',
      title: 'Make a picture for two rhyming lines.',
      aside: FoxPoem,
      items: [write('Choose two lines in Changes that rhyme. Draw what they describe.', undefined, { lines: 0, draw: true })],
    },
    {
      title: 'Read for meaning and rhyme.',
      aside: FoxPoem,
      items: [
        choice('Who is “I” in this poem?', 'the fox', ['the bear', 'the poet looking at a fox']),
        choice('Which line ends in a word that rhymes with “white”?', 'Day or night.', ['I blend with dirt.', 'In icy winter']),
        write('How does a brown coat help this fox in summer?', 'Its brown coat blends with the dirt.', { lines: 2 }),
      ],
    },
  ],
})

export const collection = defineSection({
  id: 'both-poems',
  title: 'Put the details together',
  subtitle: 'Use both poems to explain how animals change.',
  emoji: '📚',
  group: 'Poetry and reading skills',
  readFirst: 'both poems in the Poetry Collection, myView pp. 137–145',
  parts: [
    {
      source: 'myView p. 146',
      title: 'Finish the sentences. Use eat, dig, sleep, and burrow once each.',
      items: [
        write('Foxes ___ into the dirt.', 'burrow'),
        write('Bears ___ their own dens.', 'dig'),
        write('They ___ through the winter.', 'sleep'),
        write('Bears ___ lots of food before winter.', 'eat'),
      ],
    },
    {
      source: 'myView p. 146',
      title: 'Think about the words you used.',
      items: [choice('How are eat, dig, sleep, and burrow alike here?', 'They tell what animals do.', ['They name seasons.', 'They tell colors.'])],
    },
    {
      source: 'myView p. 147',
      title: 'Look back at both poems. Answer in sentences.',
      aside: BothPoems,
      items: [
        write('What makes these texts poetry?', 'They have lines, rhythm, and words that rhyme.', { lines: 2 }),
        write('Why does the author use the words “chill” and “icy”?', 'They help us imagine how cold winter feels.', { lines: 2 }),
        write('How is the bear like the fox? Use a detail from each poem.', 'Both change in winter. The bear sleeps in its den. The fox’s coat turns white.', { lines: 3 }),
      ],
    },
    {
      source: 'LAW p. 27',
      title: 'Look at each pair of pictures. What did you learn?',
      aside: PictureDetails,
      items: [
        write('Look at the top two pictures. How does the bear get ready for winter?', 'The bear digs a den in fall so it has a place to sleep in winter.', { lines: 2 }),
        write('Look at the bottom two pictures. What do you learn about the fox’s coat?', 'Its coat matches the brown dirt in summer and the white snow in winter.', { lines: 2 }),
      ],
    },
    {
      source: 'myView p. 160',
      title: 'Use a detail about each animal to make a new understanding.',
      aside: PictureDetails,
      items: [write('What do both poems help you understand about animals and the seasons?', 'Animals change in different ways when winter comes. The bear sleeps in its den, and the fox grows a white coat.', { lines: 3 })],
    },
    {
      title: 'Put clues from both poems together.',
      aside: PictureDetails,
      items: [
        choice('Which idea fits both poems?', 'Animals have different ways to live through winter.', ['All animals sleep through winter.', 'All animals turn white in winter.']),
        choice('Which pair of details shows how both animals use the ground?', 'The bear digs a den. The fox burrows in dirt.', ['The bear digs a den. The fox climbs a tree.', 'The bear makes a nest. The fox burrows in dirt.']),
        write('What could you learn from both poems that one poem alone would not show?', 'One animal changes what it does. The other changes how it looks.', { lines: 2 }),
      ],
    },
  ],
})
