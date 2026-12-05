/**
 * @param {number} timestamp
 */
export function parseNanoTimestamp(timestamp) {
	return new Date(Math.floor(timestamp * 1000));
}


/**
 * @param {Record<string, any>} obj
 * @returns {Record<string, any>}
 */
export function toCamelKeys(obj) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [
      key.charAt(0).toLowerCase() + key.slice(1),
      value
    ])
  );
}
