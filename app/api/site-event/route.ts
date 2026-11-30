export function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') !== 'same-origin') {
    return new Response(null, { status: 403 })
  }

  // Record only the event type, never contact information or a visitor ID.
  console.info(JSON.stringify({ event: 'syfernetics_phone_tap' }))
  return new Response(null, { status: 204 })
}
