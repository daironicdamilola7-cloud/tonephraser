export const FAQ_ITEMS = [
  {
    question: 'Where is my key stored?',
    answer:
      "If you choose your own key, it is saved in this browser's local storage and nowhere else. Rewrites send it straight from your browser to Anthropic, so it never reaches our servers. The free demo uses our own key on the server, which is never sent to your browser. Remove key clears it at any time.",
  },
  {
    question: 'Who pays for AI usage?',
    answer:
      "The free demo is paid for by Tonephraser and limited to 5 rewrites per day. With your own key, each rewrite is billed to your Anthropic account at Anthropic's rates. Pro, when it launches, will be managed for you.",
  },
] as const
