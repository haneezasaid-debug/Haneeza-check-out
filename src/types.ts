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

export type ClosersCode = 'C' | 'L' | 'O' | 'S1' | 'S2' | 'E' | 'R' | 'A' | 'Ethics';

export type ViewMode = 'presentation' | 'psd-audit' | 'after' | 'before' | 'split';

export interface PersuasionAnnotation {
  id: number;
  code: string;
  letter: string;
  title: string;
  categoryName: string;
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
