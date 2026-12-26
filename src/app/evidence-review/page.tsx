import { SharedNav } from '@/components/shared-nav';

export const metadata = {
  title: 'Evidence Review',
};

export default function EvidenceReviewPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <SharedNav />
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold text-slate-900">Evidence Review</h1>
        <p className="mt-3 text-slate-600">
          A four-step verification workflow for source-backed claims.
        </p>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            ['1', 'DOI Syntax', 'Validate the identifier format strictly.'],
            ['2', 'DOI Resolution', 'Check the DOI through authoritative resolvers.'],
            ['3', 'Claim Support', 'Measure whether the evidence supports the claim.'],
            ['4', 'Plagiarism', 'Check originality and report uncertainty.'],
          ].map(([step, title, description]) => (
            <li key={step} className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="text-sm font-bold text-indigo-600">Step {step}</div>
              <h2 className="mt-1 text-xl font-bold text-slate-900">{title}</h2>
              <p className="mt-2 text-sm text-slate-600">{description}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
