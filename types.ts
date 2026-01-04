
export interface Recommendation {
  title: string;
  subtitle: string;
  description: string;
  reasoning: string;
  type: 'movie' | 'song' | 'snack';
}

export interface VibeResult {
  vibeAnalysis: string;
  frequency: string;
  recommendations: Recommendation[];
}
