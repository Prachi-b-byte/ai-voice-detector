export enum Classification {
  LIKELY_AI = 'LIKELY_AI',
  LIKELY_HUMAN = 'LIKELY_HUMAN',
  INCONCLUSIVE = 'INCONCLUSIVE'
}

export interface DetectionResult {
  classification: Classification;
  confidence_score: number;
  explanation: string;
  features: {
    prosody: string;
    spectral_artifacts: string;
    linguistic_consistency: string;
  };
}

export type View = 'main' | 'info' | 'demo' | 'ml-approach' | 'architecture' | 'api';