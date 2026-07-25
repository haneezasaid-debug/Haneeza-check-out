export interface PsdItem {
  id: string;
  category: 'Primary Task Support' | 'Dialogue Support' | 'System Credibility' | 'Social Support';
  principle: string;
  score: 'High' | 'Medium' | 'Optimized';
  hneezaImplementation: string;
  evaluationExplanation: string;
  designRecommendation: string;
}

export const PSD_AUDIT_DATA: PsdItem[] = [
  // 1. Primary Task Support
  {
    id: 'pts-1',
    category: 'Primary Task Support',
    principle: 'Reduction',
    score: 'Optimized',
    hneezaImplementation: '1-click "HANEEZA10" promo chip and tactile +/- quantity steppers eliminate form inputs.',
    evaluationExplanation: 'Complex form typing is reduced to single-tap interactions. Cognitive load drops significantly when buyers apply discounts or update item quantities effortlessly.',
    designRecommendation: 'Maintain visible 1-tap micro-interactions right on the cart surface rather than hiding inputs behind accordion dropdowns.',
  },
  {
    id: 'pts-2',
    category: 'Primary Task Support',
    principle: 'Tunneling',
    score: 'Optimized',
    hneezaImplementation: 'Linear shopping cart lane featuring a prominent, elevated Haneeza Teal (#21B8C9) CTA button.',
    evaluationExplanation: 'Guides the user directly along the optimal conversion path while suppressing secondary distraction links (e.g., continue shopping, un-promoted policy pages).',
    designRecommendation: 'Keep secondary links visually muted in neutral slate grey to preserve visual tunneling toward checkout.',
  },
  {
    id: 'pts-3',
    category: 'Primary Task Support',
    principle: 'Tailoring',
    score: 'Optimized',
    hneezaImplementation: 'Subheader tailored to modest activewear audience: "Join 1,000+ women moving in faith and comfort".',
    evaluationExplanation: 'Tailors messaging directly to the specific values, modesty preferences, and lifestyle needs of Haneeza shoppers rather than generic transactional text.',
    designRecommendation: 'Combine functional product descriptions with values-based messaging tailored to core audience segments.',
  },
  {
    id: 'pts-4',
    category: 'Primary Task Support',
    principle: 'Self-Monitoring & Simulation',
    score: 'Optimized',
    hneezaImplementation: 'Real-time animated shipping bar ("Add $78.00 more for FREE shipping") and live reward points calculator.',
    evaluationExplanation: 'Simulates the exact financial benefit of adding items. Allows users to track their progress towards free shipping ($150 threshold) and loyalty tier status in real time.',
    designRecommendation: 'Ensure progress bars use high-contrast color fills and live dollar feedback upon quantity change.',
  },

  // 2. Dialogue Support
  {
    id: 'ds-1',
    category: 'Dialogue Support',
    principle: 'Praise & Celebration',
    score: 'Optimized',
    hneezaImplementation: 'Dynamic celebration alert: "🎉 FREE Shipping Unlocked!" appears when cart total reaches $150.',
    evaluationExplanation: 'Provides positive feedback and psychological validation when the user achieves a target milestone, reinforcing a positive purchasing mood.',
    designRecommendation: 'Trigger micro-animations or celebratory badges immediately when progress thresholds are reached.',
  },
  {
    id: 'ds-2',
    category: 'Dialogue Support',
    principle: 'Rewards & Incentives',
    score: 'Optimized',
    hneezaImplementation: 'VIP Activewear Circle callout ("Earn 72 Haneeza Points") & post-purchase friend referral credit.',
    evaluationExplanation: 'Offers tangible loyalty rewards and reciprocal incentives prior to checkout, reframing money spent into value accumulated.',
    designRecommendation: 'Display loyalty point calculations right next to the subtotal order summary.',
  },
  {
    id: 'ds-3',
    category: 'Dialogue Support',
    principle: 'Suggestion',
    score: 'Optimized',
    hneezaImplementation: 'Proactive promo suggestion chip ("HANEEZA10 - Save 10%") displayed directly above the total.',
    evaluationExplanation: 'Suggests helpful savings opportunities without requiring users to hunt on external coupon aggregators, keeping them on-site.',
    designRecommendation: 'Provide 1-click suggested promo codes on the main cart screen to reduce coupon bounce rate.',
  },
  {
    id: 'ds-4',
    category: 'Dialogue Support',
    principle: 'Liking & Affective Priming',
    score: 'Optimized',
    hneezaImplementation: 'Warm human micro-line: "You\'re going to love this one. Crafted with soft performance stretch."',
    evaluationExplanation: 'Applies positive emotional priming right before final commitment, alleviating last-second buyer hesitation and post-purchase regret.',
    designRecommendation: 'Incorporate comforting, empathetic product quality reassurances near commitment buttons.',
  },

  // 3. System Credibility Support
  {
    id: 'sc-1',
    category: 'System Credibility',
    principle: 'Trustworthiness & Security',
    score: 'Optimized',
    hneezaImplementation: 'Lock icon on checkout button, "256-Bit Encrypted Checkout", and 30-day risk-free return badges.',
    evaluationExplanation: 'Signals high security compliance and risk reduction at the precise moment of financial exchange, increasing transaction safety perceptions.',
    designRecommendation: 'Embed security lock signifiers directly into the primary CTA button.',
  },
  {
    id: 'sc-2',
    category: 'System Credibility',
    principle: 'Expertise & Craftsmanship',
    score: 'Optimized',
    hneezaImplementation: 'Explicit product feature tags: "Quick-Dry • Modest Fit • 4-Way Stretch Performance Fabric".',
    evaluationExplanation: 'Demonstrates deep domain knowledge and specialized craftsmanship in activewear for modest fashion consumers.',
    designRecommendation: 'Highlight functional performance attributes explicitly alongside product care details.',
  },
  {
    id: 'sc-3',
    category: 'System Credibility',
    principle: 'Surface Credibility',
    score: 'Optimized',
    hneezaImplementation: 'High-contrast clean layout, crisp typography hierarchy, zero clutter, and balanced spacing.',
    evaluationExplanation: 'Exudes professional polish. High surface credibility instantly conveys brand legitimacy and technical competence.',
    designRecommendation: 'Maintain rigorous typography scales and clean contrast ratios across dark/light surfaces.',
  },
  {
    id: 'sc-4',
    category: 'System Credibility',
    principle: 'Verifiability & Transparency',
    score: 'Optimized',
    hneezaImplementation: 'Itemized subtotal, promo deduction (-$7.20), estimated shipping, and calculated order total.',
    evaluationExplanation: 'Provides complete pricing transparency with no surprise fees or hidden charges prior to entering checkout.',
    designRecommendation: 'Never conceal shipping estimates or tax calculations until the final step.',
  },

  // 4. Social Support
  {
    id: 'ss-1',
    category: 'Social Support',
    principle: 'Social Proof / Normative Influence',
    score: 'Optimized',
    hneezaImplementation: 'Compact social proof strip: "★ Loved by 1,000+ students & active women • 4.9/5 Rating".',
    evaluationExplanation: 'Leverages social proof from relatable peer groups ("students & active women"), reassuring hesitant buyers that others validate this choice.',
    designRecommendation: 'Specify exact peer demographic groups in social proof ratings to maximize resonance.',
  },
  {
    id: 'ss-2',
    category: 'Social Support',
    principle: 'Social Comparison & In-Group Belonging',
    score: 'Optimized',
    hneezaImplementation: 'Community invitation framing: "Join 1,000+ women moving in faith and comfort".',
    evaluationExplanation: 'Transforms a simple purchase into an act of joining a movement of like-minded active women, tapping into social identity theory.',
    designRecommendation: 'Frame transactions as entry points into a supportive community.',
  },
];
