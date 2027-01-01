import { ContactHub } from '../components/ContactHub';

interface ContactPageProps {
  prefillTopic: string;
  prefillNote: string;
}

export function ContactPage({ prefillTopic, prefillNote }: ContactPageProps) {
  return (
    <ContactHub
      prefillTopic={prefillTopic}
      prefillNote={prefillNote}
      standalonePage
    />
  );
}
