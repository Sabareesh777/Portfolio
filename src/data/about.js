export const ABOUT_INVITATION = {
  eyebrow: '01 · About',
  mainText: 'Okay… curious about the human behind the pixels?',
  handwrittenCue: 'Go on, ask me something.',
  buttonAriaLabel: 'Open an interactive conversation with Sabareesh',
}

export const ABOUT_INTRO_MESSAGES = [
  {
    id: 'intro-1',
    sender: 'character',
    text: 'Hey! Finally, someone stopped scrolling.',
    handwritten: true,
  },
  {
    id: 'intro-2',
    sender: 'character',
    text: "I'm Sabareesh — a Computer Science student who likes turning ideas into working things on the web.",
  },
]

export const ABOUT_TOPICS = [
  {
    id: 'what-i-do',
    prompt: 'What do you actually do?',
    replies: [
      {
        id: 'do-1',
        text: 'I build web applications end to end — starting from responsive frontend interfaces and connecting them to backend logic, APIs, and databases.',
      },
      {
        id: 'do-2',
        text: 'Most of my time goes into making full-stack projects feel clean, reliable, and genuinely enjoyable to interact with.',
      },
    ],
    handwrittenNote: 'Mostly chasing smooth UIs and fewer bugs.',
  },
  {
    id: 'built-so-far',
    prompt: 'What have you built so far?',
    replies: [
      {
        id: 'built-1',
        text: "A few projects I've been working through:",
      },
      {
        id: 'built-2',
        title: 'Sri Bhoomi Organics',
        text: 'A MERN-based e-commerce project with a React frontend and admin interface, Node.js and Express backend, MongoDB Atlas, and Cloudinary for production media storage.',
      },
      {
        id: 'built-3',
        title: 'F6 Fitness Studio',
        text: 'A fitness studio website built with Next.js, React, and TypeScript, featuring membership and gallery administration along with Fitness Hub tools.',
      },
      {
        id: 'built-4',
        title: 'Sign Language Recognition Glove',
        text: 'A planned/documented project concept listed in my portfolio scope — more details coming once finalized.',
      },
    ],
    handwrittenNote: 'Always building, always refining.',
  },
  {
    id: 'learning',
    prompt: 'What are you learning?',
    replies: [
      {
        id: 'learn-1',
        text: 'Right now I am focused on deepening my frontend craft with advanced React, Next.js, and TypeScript.',
      },
      {
        id: 'learn-2',
        text: 'On the other side of the stack, I keep practicing backend development, API integration, full-stack application architecture, and sharper UI/UX interaction design.',
      },
    ],
    handwrittenNote: 'Still learning something new on every project.',
  },
  {
    id: 'outside-coding',
    prompt: 'What happens outside coding?',
    replies: [
      {
        id: 'outside-1',
        text: "That's classified information for now. Maybe you'll discover more as you explore the rest of the portfolio. 😄",
      },
    ],
    handwrittenNote: 'Nice try, though.',
  },
]

export const ABOUT_UI_COPY = {
  dialogLabel: 'Conversation with Sabareesh',
  closeLabel: 'Close conversation',
  hostTitle: 'Sabareesh R',
  hostSubtitle: 'Computer Science Student · Developer',
  topicsHeading: 'Ask something else',
  initialTopicsHeading: 'Pick a question',
  showAllLabel: 'Show all questions',
  revisitBadge: 'Asked',
  respondingLabel: 'Replying…',
}
