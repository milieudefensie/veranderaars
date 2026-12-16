// Milieudefensie is moving away from HubSpot. While disabled, HubSpot forms are hidden on the homepage,
// group pages and content blocks (event forms are not affected). Set to true to re-enable them.
export const HUBSPOT_FORMS_ENABLED = false;

// Pages (by slug) that keep showing their HubSpot forms even while HUBSPOT_FORMS_ENABLED is false.
export const HUBSPOT_FORMS_ALLOWED_SLUGS: string[] = ['flexpool'];

export const isHubspotFormAllowedForSlug = (slug?: string | null): boolean =>
  !!slug && HUBSPOT_FORMS_ALLOWED_SLUGS.includes(slug.replace(/^\/+|\/+$/g, ''));
