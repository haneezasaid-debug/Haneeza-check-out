export interface CartItem {
  id: string;
  name: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  image: string;
  inStock: boolean;
  sku: string;
}

export type ClosersCode = 'C' | 'L' | 'O' | 'S1' | 'S2' | 'E' | 'R' | 'A';

export type ViewMode = 'presentation' | 'psd-audit' | 'after' | 'before' | 'split';

export interface PersuasionAnnotation {
  id: number;
  code: string;
  letter: 'C' | 'L' | 'O' | 'S' | 'E' | 'R' | 'A';
  title: string;
  categoryName: 'Convenience' | 'Loss Avoidance' | 'Own Identity' | 'Status' | 'Emotion' | 'Recognition' | 'Stickiness' | 'Affordance';
  targetElement: string;
  beforeText: string;
  afterText: string;
  psychologicalMechanism: string;
  colorClass: string;
  systemTag: string;
  framingTag: string;
  onScreenText: string;
  whyItWorks: string;
  evidenceText: string;
}
