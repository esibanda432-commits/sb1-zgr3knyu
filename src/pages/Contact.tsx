import { Phone, Mail, MapPin } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import NetlifyForm from '../components/NetlifyForm';
import { PHOTOS } from '../data/photos';
import { SITE } from '../config';

export default function Contact() {
  return (
    <>
      <PageBanner photos={PHOTOS.handshake} eyebrow="Contact" title="Get in touch.">Candidate or employer, we would like to hear from you.</PageBanner>
      <section className="surface-light surface-white section-space">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="display text-3xl font-bold text-[#15171b] md:text-4xl">Contact details<span className="blue-dot">.</span></h2>
            <ul className="mt-8 grid gap-6 text-[17px] text-[#2f343b]">
              <li className="flex gap-4"><Phone className="mt-1 shrink-0 text-[var(--accent)]" /><a href={`tel:${SITE.phoneHref}`} className="hover:underline">{SITE.phone}</a></li>
              <li className="flex gap-4"><Mail className="mt-1 shrink-0 text-[var(--accent)]" /><a href={`mailto:${SITE.email}`} className="hover:underline">{SITE.email}</a></li>
              <li className="flex gap-4"><MapPin className="mt-1 shrink-0 text-[var(--accent)]" /><address className="not-italic leading-8">{SITE.addressLines.map(l => <span key={l} className="block">{l}</span>)}</address></li>
            </ul>
          </div>
          <div className="form-card">
            <NetlifyForm
              formName="contact"
              submitLabel="Send message"
              success="Thank you. We will reply as soon as we can."
              consent="I agree to Renvra Group storing my details and contacting me about my enquiry."
              fields={[
                { name: 'name', label: 'Name', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'phone', label: 'Phone', type: 'tel' },
                { name: 'about', label: 'I am a', type: 'select', required: true, options: ['Candidate', 'Employer', 'Other'] },
                { name: 'message', label: 'Message', type: 'textarea', required: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
