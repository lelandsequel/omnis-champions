import type { DfwCampusId } from './dfwCampuses';

export type AccessScopeId =
  | 'envision5'
  | 'dfw_all'
  | 'gaston'
  | 'apollo'
  | 'curtis'
  | 'founder';

export interface AccessSession {
  scope: AccessScopeId;
  label: string;
  subtitle: string;
  canSeeEnvision5: boolean;
  canSeeDfw: boolean;
  lockedCampus?: DfwCampusId;
  defaultCampus?: DfwCampusId;
}

const SESSIONS: Record<AccessScopeId, AccessSession> = {
  envision5: {
    scope: 'envision5',
    label: 'enVision Grade 5',
    subtitle: 'OMNIS Champions · enVision Grade 5',
    canSeeEnvision5: true,
    canSeeDfw: false,
  },
  dfw_all: {
    scope: 'dfw_all',
    label: 'DFW Middle Schools',
    subtitle: 'DFW 3-Campus Proof of Concept',
    canSeeEnvision5: false,
    canSeeDfw: true,
    defaultCampus: 'gaston',
  },
  gaston: {
    scope: 'gaston',
    label: 'W.H. Gaston Middle School',
    subtitle: 'Dallas ISD · Gaston Panthers',
    canSeeEnvision5: false,
    canSeeDfw: true,
    lockedCampus: 'gaston',
    defaultCampus: 'gaston',
  },
  apollo: {
    scope: 'apollo',
    label: 'Apollo Junior High',
    subtitle: 'Richardson ISD · Apollo Panthers',
    canSeeEnvision5: false,
    canSeeDfw: true,
    lockedCampus: 'apollo',
    defaultCampus: 'apollo',
  },
  curtis: {
    scope: 'curtis',
    label: 'Curtis Middle School',
    subtitle: 'Allen ISD · Curtis Cougars',
    canSeeEnvision5: false,
    canSeeDfw: true,
    lockedCampus: 'curtis',
    defaultCampus: 'curtis',
  },
  founder: {
    scope: 'founder',
    label: 'All Studios',
    subtitle: 'All Verified Studios · Founder View',
    canSeeEnvision5: true,
    canSeeDfw: true,
    defaultCampus: 'gaston',
  },
};

const PASSKEY_MAP: Record<string, AccessScopeId> = {
  champions: 'envision5',
  envision: 'envision5',
  envision5: 'envision5',
  grade5: 'envision5',
  dfw: 'dfw_all',
  texas: 'dfw_all',
  middle: 'dfw_all',
  gaston: 'gaston',
  dallas: 'gaston',
  panthers: 'gaston',
  apollo: 'apollo',
  richardson: 'apollo',
  curtis: 'curtis',
  allen: 'curtis',
  cougars: 'curtis',
  forseti: 'founder',
  captain: 'founder',
  level: 'founder',
};

export function resolvePasskey(raw: string): AccessSession | null {
  const clean = raw.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  const scope = PASSKEY_MAP[clean];
  return scope ? SESSIONS[scope] : null;
}

export function getSessionByScope(scope: AccessScopeId): AccessSession {
  return SESSIONS[scope];
}
