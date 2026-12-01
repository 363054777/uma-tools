const githubOrigin = "https://363054777.github.io";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/uma-tools") {
      url.pathname = "/uma-tools/";
      return Response.redirect(url.href, 308);
    }
    if (!url.pathname.startsWith("/uma-tools/")) {
      return new Response("Not found", { status: 404 });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }

    const upstream = new URL(githubOrigin);
    upstream.pathname = url.pathname;
    upstream.search = url.search;
    const response = await fetch(upstream, { method: request.method, redirect: "manual" });
    const location = response.headers.get("Location");
    if (location && response.status >= 300 && response.status < 400) {
      const target = new URL(location, upstream);
      if (target.origin === githubOrigin && target.pathname.startsWith("/uma-tools/")) {
        url.pathname = target.pathname;
        url.search = target.search;
        url.hash = target.hash;
        return Response.redirect(url.href, response.status);
      }
    }
    return response;
  },
};
