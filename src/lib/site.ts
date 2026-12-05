/** Canonical public origin for structured data, canonicals and social previews. */
export const SITE_URL = "https://www.synoradrive.com.au";

/** Absolute URL for a site path, e.g. absoluteUrl("/pricing"). */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

/**
 * SynoraDrive app sign-in page for dealership staff (hosted on AWS Sydney).
 */
export const APP_LOGIN_URL = "https://app.synoradrive.com.au/login";

/**
 * Legal entity behind the site. Fill in COMPANY_ACN once ASIC registers the company;
 * the footer and structured data show it only when it is set. The legal pages in
 * src/content/*.md name the entity in plain text, so add the ACN there too.
 */
export const LEGAL_ENTITY = "Synoratech Pty Ltd";
export const TRADING_NAME = "SynoraDrive";
export const COMPANY_ACN = "";
export const LEGAL_ENTITY_LONG = `${LEGAL_ENTITY} trading as ${TRADING_NAME}`;
