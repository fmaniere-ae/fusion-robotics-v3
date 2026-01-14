import Hero from '@/components/Hero';
import ContentSection from '@/components/ContentSection';
import ContactForm from '@/components/ContactForm';
import ContactInfo from '@/components/ContactInfo';

export default function ContactPage() {
  return (
    <>
      <Hero 
        title="Contact Page"
        subtitle="This is the contact page subtitle."
      />

      <ContentSection maxWidth="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left column: Info + Description */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Example contact form</h2>
            
            <p className="mb-6">
              This form is setup to use Netlify's form handling:
            </p>

            <ul className="mb-6 space-y-2">
              <li>the form action is set to the current absolute url: <code>action: '/contact/'</code></li>
              <li>a name attribute is sent with the form's data <code>'form-name': 'contact'</code></li>
              <li>netlify data attributes are added to the form <code>data-netlify data-netlify-honeypot</code></li>
            </ul>

            <p className="mb-8">
              Find out more in the{' '}
              <a href="https://www.netlify.com/docs/" target="_blank" rel="noopener noreferrer">
                Netlify Docs
              </a>
              .
            </p>

            {/* Contact Info */}
            <ContactInfo />
          </div>

          {/* Right column: Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </ContentSection>

      {/* Google Maps */}
      <section className="relative h-96 bg-gray-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3526.4!2d153.4!3d-28.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDA2JzAwLjAiUyAxNTPCsDI0JzAwLjAiRQ!5e0!3m2!1sen!2sau!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}