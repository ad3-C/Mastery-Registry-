import { SharedNav } from '@/components/shared-nav';
import { verifyObjectivesAchieved, ObjectiveResult } from '@/lib/objectives-verifier';
import { runSystemHealthCheck, HealthCheckResult } from '@/lib/system-health-checker';
import { PLATFORM_CONSTITUTION } from '@/lib/platform-constitution';
import Link from 'next/link';

export const metadata = {
  title: 'AURELIA Interface - Unified Dashboard',
  description: 'Complete platform interface with objectives, MCP tools, and governance',
};

export default async function InterfacePage() {
  const [objectives, healthChecks] = await Promise.all([
    verifyObjectivesAchieved(),
    runSystemHealthCheck(),
  ]);

  const passCount = objectives.filter(o => o.status === 'PASS').length;
  const failCount = objectives.filter(o => o.status === 'FAIL').length;
  const neutralCount = objectives.filter(o => o.status === 'NEUTRAL').length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
      <SharedNav />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 text-white p-10 rounded-3xl mb-10 shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-5xl font-bold mb-3">🌊 AURELIA Interface</h1>
              <p className="text-xl text-indigo-200">
                {PLATFORM_CONSTITUTION.motto}
              </p>
              <p className="text-sm text-indigo-300 mt-2">
                Unified dashboard for objectives, MCP tools, and governance
              </p>
            </div>
            <div className="flex gap-4">
              <StatusBadge label="PASS" count={passCount} color="green" />
              <StatusBadge label="FAIL" count={failCount} color="red" />
              <StatusBadge label="NEUTRAL" count={neutralCount} color="gray" />
            </div>
          </div>
        </div>

        {/* Quick Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <QuickNavCard
            icon="⚖️"
            title="Constitution"
            description="Platform principles & rules"
            href="#constitution"
            color="indigo"
          />
          <QuickNavCard
            icon="🎯"
            title="Objectives"
            description={`${passCount}/${objectives.length} verified`}
            href="#objectives"
            color="green"
          />
          <QuickNavCard
            icon="🔌"
            title="MCP Tools"
            description="AI agent interface"
            href="/mcp-studio"
            color="purple"
          />
          <QuickNavCard
            icon="🔍"
            title="Evidence Review"
            description="4-step verification"
            href="/evidence-review"
            color="blue"
          />
        </div>

        {/* Constitution Section */}
        <section id="constitution" className="bg-white p-8 rounded-2xl shadow-lg mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            ⚖️ Platform Constitution
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(PLATFORM_CONSTITUTION.corePillars).map(([key, value]) => (
              <div key={key} className="bg-gradient-to-br from-indigo-50 to-purple-50 p-5 rounded-xl border border-indigo-100">
                <h3 className="font-bold text-indigo-900 capitalize mb-2 flex items-center gap-2">
                  {getPillarIcon(key)} {key}
                </h3>
                <p className="text-sm text-gray-700">{value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Live Objectives */}
        <section id="objectives" className="bg-white p-8 rounded-2xl shadow-lg mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            🎯 Live Objectives Achievement
          </h2>
          <p className="text-gray-600 mb-6">
            Real-time verification of platform objectives with code-backed proof.
          </p>
          <div className="space-y-4">
            {objectives.map((obj) => (
              <ObjectiveCard key={obj.id} objective={obj} />
            ))}
          </div>
        </section>

        {/* System Health */}
        <section className="bg-white p-8 rounded-2xl shadow-lg mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            🏥 System Health Monitor
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {healthChecks.map((check, idx) => (
              <HealthCard key={idx} check={check} />
            ))}
          </div>
        </section>

        {/* MCP Tools Overview */}
        <section className="bg-white p-8 rounded-2xl shadow-lg mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            🔌 MCP Protocol Integration
          </h2>
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-xl border border-purple-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-sm text-gray-600 mb-1">Protocol</div>
                <div className="text-2xl font-bold text-purple-900">JSON-RPC 2.0</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Endpoint</div>
                <code className="text-lg font-mono text-purple-900">/api/mcp</code>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Discovery</div>
                <div className="text-lg font-bold text-purple-900">GitHub Marketplace</div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Link
                href="/mcp-studio"
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-all"
              >
                Open MCP Studio →
              </Link>
              <Link
                href="/api/mcp"
                className="px-6 py-3 bg-white hover:bg-gray-50 text-purple-600 font-bold rounded-lg border-2 border-purple-600 transition-all"
              >
                View API Docs
              </Link>
            </div>
          </div>
        </section>

        {/* Evidence Review Workflow */}
        <section className="bg-white p-8 rounded-2xl shadow-lg mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            🔍 Evidence Review Workflow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <EvidenceStep
              step={1}
              title="DOI Syntax"
              description="Strict regex validation"
              color="green"
            />
            <EvidenceStep
              step={2}
              title="DOI Resolution"
              description="CrossRef/DataCite API"
              color="amber"
            />
            <EvidenceStep
              step={3}
              title="Claim Support"
              description="Evidence backing score"
              color="blue"
            />
            <EvidenceStep
              step={4}
              title="Plagiarism"
              description="Originality verification"
              color="pink"
            />
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/evidence-review"
              className="inline-block px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-all"
            >
              Start Evidence Review →
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8 text-gray-600">
          <p className="text-sm">
            <strong>🌊 AURELIA Platform</strong> | Evidence-Led • Human-Governed • Privacy-First
          </p>
          <p className="text-xs mt-2">
            "Report only what is measured and verified. NEUTRAL is never counted as success."
          </p>
        </footer>

      </div>
    </main>
  );
}

// ============================================================
// SUB-COMPONENTS
// ============================================================

function StatusBadge({ label, count, color }: { label: string; count: number; color: string }) {
  const colorClasses: Record<string, string> = {
    green: 'bg-green-500/20 border-green-400 text-green-100',
    red: 'bg-red-500/20 border-red-400 text-red-100',
    gray: 'bg-gray-500/20 border-gray-400 text-gray-100',
  };

  return (
    <div className={`px-4 py-2 rounded-xl border ${colorClasses[color]}`}>
      <div className="text-xs opacity-75">{label}</div>
      <div className="text-2xl font-bold">{count}</div>
    </div>
  );
}

function QuickNavCard({ icon, title, description, href, color }: {
  icon: string;
  title: string;
  description: string;
  href: string;
  color: string;
}) {
  const colorClasses: Record<string, string> = {
    indigo: 'hover:border-indigo-500 hover:shadow-indigo-200',
    green: 'hover:border-green-500 hover:shadow-green-200',
    purple: 'hover:border-purple-500 hover:shadow-purple-200',
    blue: 'hover:border-blue-500 hover:shadow-blue-200',
  };

  return (
    <Link
      href={href}
      className={`bg-white p-6 rounded-xl border-2 border-gray-200 shadow-sm transition-all hover:shadow-lg ${colorClasses[color]}`}
    >
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </Link>
  );
}

function ObjectiveCard({ objective }: { objective: ObjectiveResult }) {
  const statusStyles: Record<string, string> = {
    PASS: 'bg-green-50 border-green-200',
    FAIL: 'bg-red-50 border-red-200',
    NEUTRAL: 'bg-gray-50 border-gray-200',
  };

  const statusIcons: Record<string, string> = {
    PASS: '✅',
    FAIL: '🚨',
    NEUTRAL: '⏸️',
  };

  return (
    <div className={`p-5 rounded-xl border-2 ${statusStyles[objective.status]}`}>
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{statusIcons[objective.status]}</span>
            <span className="text-xs font-bold uppercase text-gray-500">
              {objective.category}
            </span>
          </div>
          <h3 className="font-bold text-gray-900 mb-2">{objective.objective}</h3>
          <div className="bg-black/5 p-3 rounded-lg font-mono text-xs mb-2">
            <strong>Code Proof:</strong> {objective.codeProof}
          </div>
          <div className="text-sm text-gray-700">
            <strong>Live Metric:</strong> {objective.liveMetric}
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          objective.status === 'PASS' ? 'bg-green-200 text-green-800' :
          objective.status === 'FAIL' ? 'bg-red-200 text-red-800' :
          'bg-gray-200 text-gray-800'
        }`}>
          {objective.status}
        </span>
      </div>
    </div>
  );
}

function HealthCard({ check }: { check: HealthCheckResult }) {
  const statusColors: Record<string, string> = {
    PASS: 'text-green-600 bg-green-50',
    FAIL: 'text-red-600 bg-red-50',
    NEUTRAL: 'text-gray-600 bg-gray-50',
  };

  return (
    <div className={`p-4 rounded-xl border ${statusColors[check.status]} border-current`}>
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-bold">{check.component}</h4>
        <span className="text-xs font-bold">{check.status}</span>
      </div>
      <p className="text-sm opacity-90 mb-2">{check.message}</p>
      <p className="text-xs font-semibold">Action: {check.actionRequired}</p>
    </div>
  );
}

function EvidenceStep({ step, title, description, color }: {
  step: number;
  title: string;
  description: string;
  color: string;
}) {
  const colorClasses: Record<string, string> = {
    green: 'bg-green-50 border-green-300 text-green-900',
    amber: 'bg-amber-50 border-amber-300 text-amber-900',
    blue: 'bg-blue-50 border-blue-300 text-blue-900',
    pink: 'bg-pink-50 border-pink-300 text-pink-900',
  };

  return (
    <div className={`p-5 rounded-xl border-2 ${colorClasses[color]}`}>
      <div className="text-3xl font-bold mb-2">{step}</div>
      <h4 className="font-bold mb-1">{title}</h4>
      <p className="text-xs opacity-80">{description}</p>
    </div>
  );
}

function getPillarIcon(pillar: string): string {
  const icons: Record<string, string> = {
    integrity: '🛡️',
    agency: '👤',
    transparency: '🔍',
    upliftment: '🌟',
  };
  return icons[pillar] || '⚙️';
}
