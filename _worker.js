export default { async fetch(req, env) { return new Response('hello kv=' + (!!env.KV) + ' admin=' + (!!env.ADMIN)); } };
