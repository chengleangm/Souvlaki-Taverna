import { PageHero } from "../../components/PageHero";
import { ContactContent } from "../../components/ContactContent";

export const metadata={title:"Contact | Souvlaki Taverna",description:"Visit Souvlaki Taverna in Sen Sok, Phnom Penh, or contact us by phone and email."};
export default function ContactPage(){return <main><PageHero eyebrow="Come hungry" title="Find your Greek" accent="escape." copy="Drop by for a freshly grilled meal, or call ahead and we’ll have your order ready."/><ContactContent/></main>}
