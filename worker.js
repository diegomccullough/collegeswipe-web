// bucksforcollege.com shows the Scholars page at its root. Every other
// request gets the plain files, the same as on collegeswipe.app.
export default {
  fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/') {
      if (url.hostname === 'www.bucksforcollege.com') {
        url.hostname = 'bucksforcollege.com'
        return Response.redirect(url.toString(), 307)
      }
      if (url.hostname === 'bucksforcollege.com') {
        url.pathname = '/scholars'
        return env.ASSETS.fetch(new Request(url, request))
      }
    }
    return env.ASSETS.fetch(request)
  },
}
