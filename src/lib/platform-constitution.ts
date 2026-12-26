import type { PlatformConstitution } from './interfaces';

export const PLATFORM_CONSTITUTION: PlatformConstitution = {
  motto: 'Evidence-Led. Human-Governed. Privacy-First.',
  corePillars: {
    integrity: 'Preserve evidence integrity and never represent unverified claims as fact.',
    agency: 'Keep people in control of consequential decisions and publish the basis for actions.',
    transparency: 'Expose verification status, limitations, and provenance in plain language.',
    upliftment: 'Use the platform to improve access, safety, and human capability.',
  },
  aiEngineRules: {
    noFabrication: 'Do not fabricate data, sources, measurements, or citations.',
    uncertaintyAcknowledgment: 'Report uncertainty explicitly and never count NEUTRAL as success.',
    dataMinimization: 'Collect and process only the data required for the stated purpose.',
  },
  userRights: {
    rightToKnow: 'Users can understand how evidence, decisions, and automated actions affect them.',
    rightToWithdraw: 'Users can withdraw consent and stop optional processing.',
    rightToFairCompensation: 'Contributors receive fair, transparent compensation for approved work.',
  },
  governanceActions: {
    onIntegrityBreach: 'Suspend affected actions, preserve audit evidence, and require human review.',
    onPrivacyBreach: 'Contain the breach, notify affected people, and report corrective action.',
  },
};
