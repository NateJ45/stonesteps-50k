// Safe to edit by hand
// The rule for every slug an editor can type: small letters, numbers and dashes. A space in
// an address breaks the website's redirect file, and then nothing can be deployed.
// `page` has the same rule beside its own check for reserved addresses.

/** For `Rule.custom(...)`. An empty slug passes: `Rule.required()` speaks for that. */
export const plainSlug = (slug: { current?: string } | undefined): true | string => {
  const v = slug?.current;
  return !v || /^[a-z0-9-]+$/.test(v) ? true : 'Use only small letters, numbers and dashes.';
};
