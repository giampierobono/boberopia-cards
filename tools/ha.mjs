/** Opens a Home Assistant websocket connection with a long-lived token. */
import { createConnection, createLongLivedTokenAuth } from 'home-assistant-js-websocket';

/**
 * @param {string} url base URL of Home Assistant
 * @param {string} token long-lived access token
 * @returns {Promise<{ sendMessagePromise: (msg: object) => Promise<any>, close: () => void }>}
 */
export function connectHa(url, token) {
  return createConnection({ auth: createLongLivedTokenAuth(url.replace(/\/+$/, ''), token) });
}
