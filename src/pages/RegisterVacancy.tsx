import PageBanner from '../components/PageBanner';
import NetlifyForm from '../components/NetlifyForm';
import { PHOTOS } from '../data/photos';
import { specialisms } from '../data/specialisms';

export default function RegisterVacancy() {
  return (
    <>
      <PageBanner photos={PHOTOS.handshake} eyebrow="Employers" title="Register a vacancy." >Tell us about the role and a consultant will call you to agree the brief.</PageBanner>
      <section className="surface-light surface-white section-space !pt-12">
        <div className="container max-w-3xl">
          <div className="form-card">
            <NetlifyForm
              formName="register-vacancy"
              submitLabel="Register vacancy"
              success="Thank you. We have your vacancy and a consultant will contact you shortly."
              consent="I agree to Renvra Group storing these details and contacting me about this vacancy."
              fields={[
                { name: 'company', label: 'Company name', required: true },
                { name: 'contact_name', label: 'Your name', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'phone', label: 'Phone', type: 'tel', required: true },
                { name: 'job_title', label: 'Job title', required: true },
                { name: 'location', label: 'Job location', required: true, hint: 'Town or postcode.' },
                { name: 'specialism', label: 'Specialism', type: 'select', required: true, options: [...specialisms.map(s => s.title), 'Other'] },
                { name: 'contract_type', label: 'Contract type', type: 'select', required: true, options: ['Permanent', 'Contract', 'Temporary'] },
                { name: 'salary', label: 'Salary or rate', hint: 'Optional. A range is fine.' },
                { name: 'vacancies', label: 'Number of vacancies', type: 'select', options: ['1', '2-3', '4-5', '6 or more'] },
                { name: 'description', label: 'Role description', type: 'textarea', required: true, hint: 'Main duties, skills, machines or equipment, and shift pattern.' },
                { name: 'job_spec', label: 'Job specification', type: 'file', accept: '.pdf,.doc,.docx', hint: 'Optional. PDF or Word, up to 8MB.' },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
