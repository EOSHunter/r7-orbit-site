// The exporter resolves the local mount to either the guide domain or a portable file URL.
const guides = import.meta.env.RELAY_PAGES ? '/relay-hub/' : 'https://relay.r7orbit.io/';
export const guideUrl = (topic = '') => guides + (topic ? topic + '/' : '');
