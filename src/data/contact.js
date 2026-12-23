export const CONTACT_CONTENT = {
  eyebrow: '04 · Contact',
  heading: "Let's build something thoughtful.",
  intro:
    'Have a project idea, collaboration, or question about my work? Reach out using the form alongside.',
  supporting:
    'This form validates your details right in the browser. Because no email backend is connected yet, nothing is transmitted automatically.',
  fields: {
    name: {
      label: 'Name',
      placeholder: 'Your name',
      requiredError: 'Please enter your name.',
    },
    email: {
      label: 'Email',
      placeholder: 'you@example.com',
      requiredError: 'Please enter your email address.',
      invalidError: 'Please enter a valid email address.',
    },
    subject: {
      label: 'Subject',
      placeholder: 'Project inquiry, collaboration, or question',
      requiredError: 'Please add a short subject.',
    },
    message: {
      label: 'Message',
      placeholder: 'Share a few details about what you have in mind…',
      requiredError: 'Please write a brief message (at least 10 characters).',
      shortError: 'Please write at least 10 characters so there is enough context.',
    },
  },
  submitLabel: 'Validate message',
  submittingLabel: 'Validating…',
  validatedTitle: 'Preview validated locally (not sent)',
  validatedBody:
    'Your inputs passed validation. No backend or email service is currently connected to this static portfolio, so this message was not delivered.',
  resetLabel: 'Clear form',
}
