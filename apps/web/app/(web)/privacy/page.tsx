import { meta } from "@workspace/data/meta"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="mx-auto max-w-3xl prose prose-neutral dark:prose-invert">
        <h1>Privacy Policy</h1>
        <p className="text-sm text-neutral-500">Last Updated: {new Date().toLocaleDateString()}</p>
        
        <h2>1. Introduction</h2>
        <p>
          Welcome to {meta.name}. We are committed to protecting your privacy. 
          This Privacy Policy explains how we collect, use, and share information about you when you use our services.
        </p>

        <h2>2. Information We Collect</h2>
        <p>
          When you use our services, we may collect information about you, including your name, email address, and learning progress. 
          If you sign in using a third-party service like Google, we receive some information from that service.
        </p>

        <div className="my-8 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-6 dark:bg-amber-950/30">
          <h3 className="text-amber-800 dark:text-amber-400 mt-0">Important Notice Regarding AI</h3>
          <p className="text-amber-900 dark:text-amber-200 mb-0">
            Please remember that your <strong>Google name is shared with AI</strong> language models to provide a personalized coaching experience. By using our AI features, you consent to this data sharing.
          </p>
        </div>

        <h2>3. How We Use Your Information</h2>
        <p>
          We use the information we collect to:
        </p>
        <ul>
          <li>Provide, maintain, and improve our services.</li>
          <li>Personalize your learning experience and vocabulary coaching.</li>
          <li>Send you technical notices, updates, and support messages.</li>
        </ul>

        <h2>4. Data Security</h2>
        <p>
          We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, loss, or alteration.
        </p>

        <h2>5. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us or check our GitHub repository at <a href={meta.github} target="_blank" rel="noreferrer">Verbly on GitHub</a>.
        </p>
      </div>
    </div>
  )
}
