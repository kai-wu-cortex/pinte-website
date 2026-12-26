// This route is separate from www's static assets. Never redirect a subdomain.
export default {
  fetch(request) {
    const url = new URL(request.url);
    if (url.hostname !== 'pintecl.com') return new Response(null, { status: 404 });
    return Response.redirect('https://www.pintecl.com' + url.pathname + url.search, 301);
  },
};
