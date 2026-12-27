import { defineSection } from '../../../components/quiz/types'
import { choice, order, write } from '../../grade-1-midterm-1/helpers'
import { BearPoem, BothPoems, FoxPoem, NurseryRhyme, PictureDetails } from '../ReadingCards'
import { genres, poetryHelp, rhyme, rhythm, synthesis, textEvidence, verseLine } from './help'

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
        write(
          'How is poetry different from informational text?', 'One answer is “Poetry is written in lines and can have a beat. Informational text gives facts.”',
          {
            lines: 3,
            ...poetryHelp('Listen to “dock” and “clock” at the ends of two lines. The rhyme and the beat help you hear the poem. An informational page might tell how a clock works.'),
          },
        ),
      ],
    },
    {
      source: 'myView p. 131 · Poetry Anchor Chart',
      title: 'Read the words aloud. Listen for a pattern.',
      items: [
        choice(
          'Which word rhymes with “cat”?', 'rat', ['cut', 'cot'],
          rhyme('Say “cat” and “rat.” Both end with the sound “at.” “Cut” and “cot” end with t, but their middle sounds are different.'),
        ),
        choice(
          'Say “The mouse ran up the clock.” Clap on “mouse,” “up,” and “clock.” What do the claps show?', 'the beat of the line', ['the number of lines', 'the words that rhyme'],
          rhythm('Say it as “the MOUSE ran UP the CLOCK.” The claps land on the three strong beats you can hear.'),
        ),
      ],
    },
    {
      title: 'Look and listen for patterns in the words.',
      items: [
        choice(
          'What do you call one row of words in a poem?', 'a line', ['a page', 'a title'],
          verseLine('“In icy winter” is one line. “My coat turns white.” begins the next line, even though the same thought continues.'),
        ),
        choice(
          'Which pair of words rhymes?', 'coat and boat', ['coat and cat', 'coat and cold'],
          rhyme('“Coat” and “boat” share the sound “oat.” Hear how the first sound changes while the rest sounds the same.'),
        ),
        choice(
          'Tap your knees as you say “The fox ran up the hill.” What are you tapping?', 'the rhythm', ['the title', 'the rhyme'],
          rhythm('Listen to “the FOX ran UP the HILL.” The taps on the strong words follow the rhythm.'),
        ),
        choice(
          'Read these lines.\nA fox ran by.\nA bird flew high.\nWhich words rhyme?', 'by and high', ['fox and flew', 'bird and ran'],
          rhyme('Say the last word of each line. “By” and “high” end in the same long i sound even though their letters look different.'),
        ),
        write(
          'Finish the line with a word that rhymes with “day.” The pups run out to ___.', 'One answer is “play.”',
          rhyme('“Play” has the same ending sound as “day.” It also makes sense as something pups run out to do.'),
        ),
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
        choice('How does the bear feel just before it goes to sleep?', 'Full and happy.', ['Cold and hungry.', 'Sad and lonely.']),
        choice('What season is the poem mostly about?', 'winter', ['spring', 'summer']),
      ],
    },
    {
      source: 'LAW p. 22',
      title: 'Answer in complete sentences.',
      aside: BearPoem,
      items: [
        write(
          'What makes this reading poetry?', 'It has a beat and rhyming words like “sleep” and “deep.”',
          {
            lines: 2,
            ...poetryHelp('Read “I sleep and sleep” and “And snowfalls deep.” The poet chose “sleep” and “deep” so the ends of those lines sound alike.'),
          },
        ),
        write('Have you ever seen snow? What was it like? If you have never seen snow, describe how you imagine it.', undefined, { lines: 3 }),
      ],
    },
    {
      source: 'myView pp. 139, 141',
      title: 'Read closely. Use words from the poem.',
      aside: BearPoem,
      items: [
        write(
          'Read the first four lines aloud. Clap the beat. Write two words you clapped on.', 'For example, “day” and “play.” Other beats are possible.',
          {
            lines: 2,
            ...rhythm('Read “I eat all day” aloud. Try a clap on “eat” and another on “day.” Choose two words where you felt a beat.'),
          },
        ),
        choice(
          'Which line tells what the bear does when winter comes?', 'I sleep and sleep', ['I eat all day.', 'Then dig my den—'],
          textEvidence('“I sleep and sleep” tells the bear’s winter action. Eating and digging happen earlier in the poem.'),
        ),
      ],
    },
    {
      source: 'LAW p. 26',
      title: 'Find one rhyme in the poem. Add one of your own.',
      aside: BearPoem,
      items: [
        write(
          'Which words rhyme with “day”?', 'Two examples are “play” and “way.”',
          {
            lines: 2,
            ...rhyme('“Play” in the poem has the same long a sound as “day.” Another word with that sound is “way.”'),
          },
        ),
        write(
          'Which words rhyme with “sleep”?', 'Two examples are “deep” and “sheep.”',
          {
            lines: 2,
            ...rhyme('Listen to “sleep” and “deep” in the poem. They both end in “eep.” A new word with that sound is “sheep.”'),
          },
        ),
      ],
    },
    {
      source: 'myView p. 153',
      title: 'Read The Long Sleep aloud and clap with a partner.',
      aside: BearPoem,
      items: [
        write(
          'Clap the rhythm together. Write one line you clapped.', 'One line is “I eat all day.”',
          {
            lines: 2,
            ...rhythm('One partner can read “I eat all day” while the other claps. Try switching roles to hear the beat again.'),
          },
        ),
      ],
    },
    {
      title: 'Use clues from the poem.',
      aside: BearPoem,
      items: [
        order('What does the bear do first, next, and last?', ['It eats all day.', 'It digs its den.', 'It sleeps through winter.'], { vertical: true }),
        choice('Which words help you picture fall?', 'red leaves', ['snowfalls deep', 'winter’s chill']),
        choice('Why does the poet use “sleep” twice in one line?', 'To show that the bear sleeps a long time.', ['To show that two bears are sleeping.', 'To show that the bear wakes twice.']),
        write(
          'Find a line that tells how the bear feels after eating.', '“Full and happy,”',
          textEvidence('“Full and happy” gives two clues about the bear after eating. Those exact words support your answer.'),
        ),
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
        write(
          'What makes this reading a poem?', 'It is written in lines and has rhythm and rhyme.',
          {
            lines: 2,
            ...poetryHelp('Look at the short lines about the fox. Listen to how “brown” and “down” sound at the ends of two lines. That sound pattern is one clue.'),
          },
        ),
        write(
          'Do you think this poem is fiction or nonfiction? Give a clue from the poem.', 'Example — I think it is nonfiction. It tells how a fox’s coat turns white in winter.',
          {
            lines: 2,
            ...genres('The fox tells us how its coat changes color. That is a real fact. You could also notice that the poet imagines a fox speaking. Explain your idea with a line from the poem.'),
          },
        ),
      ],
    },
    {
      source: 'myView pp. 143, 145',
      title: 'Find the lines that give you clues.',
      aside: FoxPoem,
      items: [
        write(
          'Find two lines in the first half that rhyme. Write them.', '“My coat is brown.” and “I burrow down.”',
          {
            lines: 2,
            ...rhyme('“My coat is brown” ends in “brown.” “I burrow down” ends in “down.” Say those two words and listen to their matching sound.'),
          },
        ),
        write(
          'Which line tells how the fox changes in winter?', '“My coat turns white.”',
          {
            lines: 2,
            ...textEvidence('Look for words that name a change. “My coat turns white” tells exactly what happens to the fox’s fur.'),
          },
        ),
      ],
    },
    {
      source: 'myView p. 153',
      title: 'Make a picture for two rhyming lines.',
      aside: FoxPoem,
      items: [
        write(
          'Choose two lines in Changes that rhyme. Draw what they describe.', undefined,
          {
            lines: 0, draw: true,
            ...rhyme('You could draw a brown fox digging down. Your picture would show both “My coat is brown” and “I burrow down.”'),
          },
        ),
      ],
    },
    {
      title: 'Read for meaning and rhyme.',
      aside: FoxPoem,
      items: [
        choice('Who is “I” in this poem?', 'the fox', ['the bear', 'the poet looking at a fox']),
        choice(
          'Which line ends in a word that rhymes with “white”?', 'Day or night.', ['I blend with dirt.', 'In icy winter'],
          rhyme('Listen to the last word of “Day or night.” The words “night” and “white” both end in the sound “ite.”'),
        ),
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
        write('Bears ___ through the winter.', 'sleep'),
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
        write(
          'What makes these texts poetry?', 'They have lines, rhythm, and words that rhyme.',
          {
            lines: 2,
            ...poetryHelp('Try one pair from each poem. “Day” and “play” rhyme in the bear poem. “Brown” and “down” rhyme in the fox poem.'),
          },
        ),
        write('Why does the author use the words “chill” and “icy”?', 'They help us imagine how cold winter feels.', { lines: 2 }),
        write(
          'How is the bear like the fox? Use a detail from each poem.', 'Both change in winter. The bear sleeps in its den. The fox’s coat turns white.',
          {
            lines: 3,
            ...textEvidence('Look for one winter detail in each poem. The bear sleeps and the fox grows a white coat. Together these details show two ways animals change in winter.'),
          },
        ),
      ],
    },
    {
      source: 'LAW p. 27',
      title: 'Look at each pair of pictures. What did you learn?',
      aside: PictureDetails,
      items: [
        write(
          'Look at the top two pictures. How does the bear get ready for winter?', 'The bear digs a den in fall so it has a place to sleep in winter.',
          {
            lines: 2,
            ...synthesis('First the bear digs. Later it sleeps in a den surrounded by snow. Seeing both helps you work out why it dug that hole.'),
          },
        ),
        write(
          'Look at the bottom two pictures. What do you learn about the fox’s coat?', 'Its coat matches the brown dirt in summer and the white snow in winter.',
          {
            lines: 2,
            ...synthesis('The brown coat matches dirt. The white coat matches snow. Together the pictures show how the fox stays hard to see in two seasons.'),
          },
        ),
      ],
    },
    {
      source: 'myView p. 160',
      title: 'Use a detail about each animal to make a new understanding.',
      aside: PictureDetails,
      items: [
        write(
          'What do both poems help you understand about animals and the seasons?', 'Animals change in different ways when winter comes. The bear sleeps in its den, and the fox grows a white coat.',
          {
            lines: 3,
            ...synthesis('Put the sleeping bear beside the white fox in your mind. Both live through winter, and each has its own way of doing that.'),
          },
        ),
      ],
    },
    {
      title: 'Put clues from both poems together.',
      aside: PictureDetails,
      items: [
        choice(
          'Which idea fits both poems?', 'Animals have different ways to live through winter.', ['All animals sleep through winter.', 'All animals turn white in winter.'],
          synthesis('Check your idea against each animal. Sleeping fits the bear. A white winter coat fits the fox. An idea about different ways to live through winter fits both.'),
        ),
        choice(
          'Which pair of details shows how both animals use the ground?', 'The bear digs a den. The fox burrows in dirt.', ['The bear digs a den. The fox climbs a tree.', 'The bear makes a nest. The fox burrows in dirt.'],
          synthesis('“Then dig my den” puts the bear in the ground. “I burrow down” shows how the fox uses the ground, too.'),
        ),
        write(
          'What could you learn from both poems that one poem alone would not show?', 'One animal changes what it does. The other changes how it looks.',
          {
            lines: 2,
            ...synthesis('Reading about just the bear shows one way to live through winter. The fox’s change of color gives you a second way to compare with the bear’s long sleep.'),
          },
        ),
      ],
    },
  ],
})
