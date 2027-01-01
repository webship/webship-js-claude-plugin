// The small part of JSON Schema the tool input schemas use: an object of typed
// properties with required keys, defaults, enums and number bounds.

const TYPES = {
  string: (v) => typeof v === 'string',
  number: (v) => typeof v === 'number' && Number.isFinite(v),
  integer: (v) => Number.isInteger(v),
  boolean: (v) => typeof v === 'boolean',
  array: (v) => Array.isArray(v),
  object: (v) => v !== null && typeof v === 'object' && !Array.isArray(v),
};

export function validate(schema, input) {
  const errors = [];
  if (!TYPES.object(input)) return { errors: ['arguments must be an object'], value: {} };
  const props = schema.properties || {};
  const value = {};
  for (const key of Object.keys(input)) {
    if (!props[key]) {
      if (schema.additionalProperties === false) errors.push(`unknown argument "${key}"`);
      continue;
    }
    value[key] = input[key];
  }
  for (const [key, p] of Object.entries(props)) {
    if (value[key] === undefined || value[key] === null) {
      delete value[key];
      if (p.default !== undefined) value[key] = p.default;
      continue;
    }
    const v = value[key];
    const types = [].concat(p.type || []);
    if (types.length && !types.some((t) => TYPES[t] && TYPES[t](v))) {
      errors.push(`"${key}" must be ${types.join(' or ')}`);
      continue;
    }
    if (p.enum && !p.enum.includes(v)) errors.push(`"${key}" must be one of ${p.enum.join(', ')}`);
    if (typeof v === 'number') {
      if (p.minimum !== undefined && v < p.minimum) errors.push(`"${key}" must be >= ${p.minimum}`);
      if (p.maximum !== undefined && v > p.maximum) errors.push(`"${key}" must be <= ${p.maximum}`);
    }
    if (typeof v === 'string') {
      if (p.minLength !== undefined && v.length < p.minLength) errors.push(`"${key}" must not be empty`);
      if (p.format === 'uri' && !/^[a-z][a-z0-9+.-]*:\/\/\S+$/i.test(v)) errors.push(`"${key}" must be a URL such as https://example.com`);
    }
    if (Array.isArray(v) && p.items && p.items.type) {
      if (!v.every((x) => TYPES[p.items.type](x))) errors.push(`"${key}" must be an array of ${p.items.type}`);
    }
  }
  for (const key of schema.required || []) {
    if (value[key] === undefined) errors.push(`"${key}" is required`);
  }
  return { errors, value };
}
