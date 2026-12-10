# Syfernetics 2036 release

This release continues the existing Next.js site and retains the canonical domain, service landing pages, and legacy redirects.

## Media

- The Conductor desktop still is a real capture of CYRA. Current demo footage is shown only when a reviewed MP4 is present.
- The Omega GPU recording is historical AXIOM activity, not a fresh benchmark or a claim about Conductor load. It is silent.
- AXIOM: Beyond the Prompt is an approved archival trailer, not the full documentary. It combines studio-presenter footage, conceptual diagrams, and real prototype footage with burned-in captions.
- Renderer and Xoduz excerpts are labeled archival and silent. The legacy Xoduz media route now serves the cropped visualization without tabs, chats, or system controls. The original remains in the repository history and was backed up before editing.
- Baldwin Minute Watch front pages are original public editions. The FORGE and Calibration IQ graphics are conceptual diagrams; they do not expose databases, credentials, repair orders, or customer information.

## Release check

1. Use the exact committed revision from a clean checkout. Do not deploy untracked working files or production-test recordings.
2. Run the Phase A and B SEO validation scripts, then run the production build.
3. Start the build at 127.0.0.1:3041, then run `node scripts/smoke-2036.mjs`. Set REQUIRE_CONDUCTOR_DEMO=1 when the reviewed current MP4 is included.
4. Check the mobile navigation, all contact fields, the architecture disclosures and video playback in browser. Do not send an unsolicited test inquiry. Headless browser checks covered all 30 sitemap routes at 320, 390, 820, and 1440 CSS pixels. The contact UI success state was checked with a browser-intercepted response; malformed submissions were tested against the real local route without emailing anyone.
5. Publish via the existing Syfernetics deployment. On the public endpoint, rerun `node scripts/smoke-2036.mjs https://www.syfernetics.com`, verify the deployment identifies the expected SHA, and check browser playback.

For the reproducible viewport, video, and contact UI pass, open the preview in a dedicated Playwright CLI session and run:

    npx --package @playwright/cli playwright-cli -s=syfer2036 open http://127.0.0.1:3041
    npx --package @playwright/cli playwright-cli -s=syfer2036 run-code --filename scripts/smoke-2036-browser.js
    npx --package @playwright/cli playwright-cli -s=syfer2036 close

The browser probe intercepts the contact POST. It does not send a real message.

## New capture

The 23.6-second demo and nine-second silent CYRA crop derive from the Dec. 10 1920×1080 OBS take, with browser chrome cropped out. The telemetry chart summarizes the contemporaneous device-wide samples and is not an inference-only benchmark. The downloadable demo includes app audio and English captions. No actual customer information or access details are included.

## Final creative refinement

The site uses new, optimized editorial compositions: original Baldwin and Putnam newspaper covers; actual Baldwin County public records for the FORGE composition; actual commercial site previews; and an engineering image pairing a Conductor capture with an explicitly historical Task Manager recording. No staged client records are exposed. Lettering and supporting diagrams are illustrative, not product screenshots, where indicated.

Omega’s 12-second engineering study consists of the Dec. 10 capture and NVIDIA-SMI samples from that session. The chart rolls over the preceding 12 seconds of sampled utilization, aligned approximately by OBS start-log time. These are whole-device readings, not model-only measurements, and the cut is silent. The 1080p narrated-by-X demonstration and its captions remain separate. No new Conductor or AXIOM runtime changes were made.

The refinement smoke pass checks existing SEO routes, actual browser image decode, video playback, navigation, responsive widths, and contact validation without sending a test email. Browser rendering at phone width does not assert a physical device was tested.