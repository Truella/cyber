export type Severity = 'high' | 'medium' | 'low' | 'info';

export type Verdict = 'red_flags' | 'unknown' | 'no_red_flags';

export interface Flag {
  id: string;
  severity: Severity;
  message: string;
  evidence: string;
}

export interface InspectResult {
  verdict: Verdict;
  registeredDomain: string | null;
  host: string | null;
  flags: Flag[];
  notes: string[];
  explanation: string;
}

export interface ParsedInput {
  url: URL | null;
  error: string | null;
}

export interface HostInfo {
  host: string;
  hasUserinfo: boolean;
  port: string;
  protocol: string;
  pathAndQuery: string;
}

export interface RuleContext {
  rawInput: string;
  url: URL;
  host: string;
  unicodeHost: string;
  isPunycode: boolean;
  mixedScript: boolean;
  registeredDomain: string | null;
  allowlist: string[];
  protocol: string;
  hasUserinfo: boolean;
  isIp: boolean;
  pathAndQuery: string;
}

export type Rule = (ctx: RuleContext) => Flag | null;
