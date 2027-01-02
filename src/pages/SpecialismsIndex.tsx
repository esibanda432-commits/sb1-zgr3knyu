import PageBanner from '../components/PageBanner';
import SpecialismDeck from '../components/SpecialismDeck';
import CtaBand from '../components/CtaBand';
import { PHOTOS } from '../data/photos';

export default function SpecialismsIndex({ navigate }: { navigate: (p: string) => void }) {
  return (
    <>
      <PageBanner photos={PHOTOS.colleagues} eyebrow="Our specialisms" title="Skilled trades, specialist focus.">Choose an industry to see our approach and current roles.</PageBanner>
      <section className="section-space surface-light surface-white"><div className="container"><SpecialismDeck navigate={navigate} /></div></section>
      <CtaBand navigate={navigate} />
    </>
  );
}
