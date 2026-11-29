/**
 * Free resources offered from the short-form videos. They are in French, like
 * the videos; the English home lists them too, flagged as French.
 * Short links (/cerveau, /app, /compta, /kit, /opencode) live in vercel.json for DMs.
 */
export interface Resource {
  title: string;
  tagline: { en: string; fr: string };
  href: string;
  /** What the reader gets when they click. */
  kind: 'guide' | 'pdf' | 'list';
}

export const RESOURCES: Resource[] = [
  {
    title: 'Assistant comptable IA',
    tagline: {
      en: 'Eight steps for an AI agent that fetches your invoices, files them and prepares your VAT return.',
      fr: 'Les 8 étapes pour qu’un agent IA récupère tes factures, les dépose chez ton comptable et prépare ta TVA.',
    },
    href: '/fr/compta-ia/',
    kind: 'guide',
  },
  {
    title: 'Checklist app Claude',
    tagline: {
      en: 'Eight checks before you click “Install as app” in Claude: data, permissions, limits, a way out.',
      fr: 'Les 8 points à vérifier avant de cliquer sur « Install as app » dans Claude : données, permissions, quotas, sortie de secours.',
    },
    href: '/fr/checklist-app-claude/',
    kind: 'guide',
  },
  {
    title: 'Second cerveau',
    tagline: {
      en: 'Set up a second brain your AI reads before it answers. Claude, ChatGPT or Mistral.',
      fr: 'Installe un second cerveau que ton IA lit avant de te répondre. Claude, ChatGPT ou Mistral.',
    },
    href: '/fr/second-cerveau/',
    kind: 'guide',
  },
  {
    title: 'Guide OpenCode',
    tagline: {
      en: 'Code with AI without a subscription: free models, set up step by step.',
      fr: 'Coder avec l’IA sans abonnement : les modèles gratuits, pas à pas.',
    },
    href: '/guide-opencode.pdf',
    kind: 'pdf',
  },
  {
    title: 'Kit de survie numérique',
    tagline: {
      en: 'Five habits for the day your bank or your phone goes down.',
      fr: 'Cinq réflexes pour le jour où ta banque ou ton téléphone lâche.',
    },
    href: '/kit-survie-numerique.pdf',
    kind: 'pdf',
  },
  {
    title: 'Formation 101',
    tagline: {
      en: 'Build a professional website with AI. Waiting list, launch price.',
      fr: 'Construire ton site professionnel avec l’IA. Liste d’attente, prix de lancement.',
    },
    href: '/fr/liste-attente/',
    kind: 'list',
  },
];
