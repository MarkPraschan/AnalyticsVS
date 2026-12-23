import type { PricingInput, PricingResult } from './types';
import { applyProjectPricing, TOOL_PROJECT_CONFIGS, projectCount } from './projects';

const FREE_MONTHLY_SESSIONS = 200_000;
const GROWTH_ENTRY_ANNUAL = 39;

export function calculateHotjarPricing(input: PricingInput): PricingResult {
  const estimatedMonthlySessions = Math.ceil(input.pageviews / 3);
  const projects = projectCount(input);

  let base: PricingResult;

  if (estimatedMonthlySessions <= FREE_MONTHLY_SESSIONS && projects <= 1) {
    base = {
      monthlyCost: 0,
      label: 'Experience Analytics Free',
      note: `Estimated ~${estimatedMonthlySessions.toLocaleString()} monthly sessions from ${input.pageviews.toLocaleString()} pageviews (assumes ~3 pageviews/session). Free includes up to 200,000 monthly sessions with sampled replay. Growth starts at $39/month billed annually for retention, extra projects, and a higher replay share, not extra session volume versus Free.`,
    };
  } else if (estimatedMonthlySessions <= FREE_MONTHLY_SESSIONS && projects <= 3) {
    base = {
      monthlyCost: GROWTH_ENTRY_ANNUAL,
      label: 'Experience Analytics Growth (from 7k sessions, annual)',
      note: `Estimated ~${estimatedMonthlySessions.toLocaleString()} monthly sessions from ${input.pageviews.toLocaleString()} pageviews. Free includes 1 project. Growth includes 3 projects and starts at $39/month billed annually. Pack-by-pack dollars live on the Hotjar pricing article.`,
    };
  } else {
    base = {
      monthlyCost: null,
      label: 'Contact / published Growth packs above 200k sessions',
      note: `Estimated ~${estimatedMonthlySessions.toLocaleString()} monthly sessions from ${input.pageviews.toLocaleString()} pageviews. Public Growth packs list through 200,000 sessions; Pro and extra projects are custom quotes. See the Hotjar pricing article.`,
    };
  }

  return applyProjectPricing(TOOL_PROJECT_CONFIGS.hotjar, input, base);
}
