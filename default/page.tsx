import Hero from '@/components/Hero';
import ContentSection from '@/components/ContentSection';

export default function DefaultPage() {
  return (
    <>
      <Hero title="Default" />

      <ContentSection maxWidth="md">
        <h2 className="text-3xl font-bold mb-6">This is the DefaultPage template</h2>
        
        <p className="mb-4">Paragraphs are separated by a blank line.</p>
        
        <p className="mb-6">
          The second paragraph. This is placeholder text that our web designers put here to make sure words appear properly on your website. <em>Italic</em>, <strong>bold</strong>, and <code className="monospace">monospace</code>.
        </p>

        <h3 className="text-2xl font-bold mt-8 mb-4">Unordered lists:</h3>
        <ul className="mb-6">
          <li>this one</li>
          <li>that one</li>
          <li>the other one</li>
        </ul>

        <h3 className="text-2xl font-bold mt-8 mb-4">Ordered lists:</h3>
        <ol className="mb-6">
          <li>first item</li>
          <li>second item</li>
          <li>third item</li>
        </ol>

        <blockquote className="my-8">
          Block quotes are written like so.
          <br />
          They can span multiple paragraphs, if you like.
        </blockquote>

        <h1 className="mt-12 mb-4">Heading 1</h1>
        <h2 className="mb-4">Heading 2</h2>
        <h3 className="mb-4">Heading 3</h3>
        <h4 className="mb-4">Heading 4</h4>
        <h5 className="mb-4">Heading 5</h5>
        <h6 className="mb-8">Heading 6</h6>

        {/* Icon example */}
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full">
          <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" />
          </svg>
        </div>
      </ContentSection>
    </>
  );
}