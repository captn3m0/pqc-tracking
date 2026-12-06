// Redirects any path that contains capitals to its lowercase form.
export default (request) => {
  const url = new URL(request.url);
  const lower = url.pathname.toLowerCase();
  if (lower === url.pathname) return;
  url.pathname = lower;
  return Response.redirect(url, 301);
};

export const config = { pattern: "^/[^?]*[A-Z][^?]*$", excludedPath: ["/assets/*", "/api/*", "/.netlify/*"] };
