import { ArrowLeft, MapPin, Coins, Briefcase } from 'lucide-react';
import NavLink from '../components/NavLink';
import NetlifyForm from '../components/NetlifyForm';
import { jobById } from '../data/jobs';
import { labelOf } from '../data/specialisms';

export default function Apply({ id, navigate }: { id: string; navigate: (p: string) => void }) {
  const job = jobById(id);
  if (!job) {
    return (
      <section className="section-space pt-[180px]"><div className="container text-center">
        <h1 className="display text-4xl font-bold">This job is no longer available</h1>
        <NavLink href="/jobs" navigate={navigate} className="button-primary mt-8">Browse all jobs</NavLink>
      </div></section>
    );
  }
  return (
    <>
      <section className="border-b border-white/[.07] bg-[#0b0b0d] pb-10 pt-[150px]">
        <div className="container">
          <NavLink href={`/jobs/${job.id}`} navigate={navigate} className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white"><ArrowLeft size={16} /> Back to job</NavLink>
          <p className="eyebrow mt-6">Apply</p>
          <h1 className="display mt-3 text-4xl font-extrabold md:text-5xl">{job.title}<span className="blue-dot">.</span></h1>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-white/85">
            <li className="flex items-center gap-2"><Briefcase size={17} />{labelOf(job.specialism)} · {job.type}</li>
            <li className="flex items-center gap-2"><MapPin size={17} />{job.location}</li>
            <li className="flex items-center gap-2"><Coins size={17} />{job.pay}</li>
          </ul>
        </div>
      </section>
      <section className="surface-light surface-white section-space !pt-12">
        <div className="container max-w-3xl">
          <p className="mb-8 text-lg leading-8 text-[#3a3f47]">Send us your details and CV. A consultant will call you to talk through the role before anything goes to the employer.</p>
          <div className="form-card">
            <NetlifyForm
              formName="job-application"
              hidden={{ job: job.title, ref: job.ref, location: job.location }}
              submitLabel="Submit application"
              success="Thank you. We have your application and a consultant will be in touch shortly."
              consent="I agree to Renvra Group storing my details and CV to process this application, and contacting me about this and similar roles."
              fields={[
                { name: 'first_name', label: 'First name', required: true },
                { name: 'last_name', label: 'Last name', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'phone', label: 'Phone', type: 'tel', required: true },
                { name: 'town', label: 'Town or city', required: true },
                { name: 'right_to_work', label: 'Do you have the right to work in the UK?', type: 'select', options: ['Yes', 'No'], required: true },
                { name: 'cv', label: 'Upload your CV', type: 'file', required: true, accept: '.pdf,.doc,.docx', hint: 'PDF or Word, up to 8MB.' },
                { name: 'message', label: 'Anything you would like us to know', type: 'textarea', hint: 'Optional. For example notice period or preferred shift pattern.' },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
