export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/googlec661fe95c236f172.html") {
      return new Response("google-site-verification: googlec661fe95c236f172.html\n", {
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }

    return env.ASSETS.fetch(request);
  }
};