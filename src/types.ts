export enum LegalStrength {
  WEAK = "Lemah",
  MEDIUM = "Cukup",
  STRONG = "Kuat",
}

export interface RebuttalRule {
  strength: LegalStrength;
  score: number;
  gradeLabel: string;
  rebuttalText: string; // Teks sanggahan hakim untuk mematahkan argumen tergugat
  counterArgText?: string; // Strategi serangan balik / pembelaan taktis Tergugat untuk menetralisir argumen hakim
}

export interface KeyPhrase {
  id: string;
  text: string; // Frasa kunci penanda
  alternatives: string[]; // Variasi frasa agar pencarian fleksibel
}

export interface JudgeQuestion {
  id: string;
  topic: string;
  questionText: string;
  contextNote?: string;
  pdfReferenceSource: string; // Sumber jawaban terlampir (dari berkas asli PDF)
  keyPhrases: KeyPhrase[];
  grading: {
    strong: RebuttalRule;
    medium: RebuttalRule;
    weak: RebuttalRule;
  };
}

export interface Defendant {
  id: string;
  name: string;
  roleDescription: string;
  questions: JudgeQuestion[];
}

export interface SimulationResult {
  score: number;
  maxScore: number;
  verdict: string;
  legalAnalysis: string;
  recommendations: string[];
}

