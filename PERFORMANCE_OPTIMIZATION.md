# Performance optimization

## Current optimizations

- The hero is rendered without entry animations or scroll-driven parallax so its text is visible immediately.
- Below-the-fold sections load their JavaScript when they approach the viewport. Anchor targets remain available while their sections load.
- Registration and its form-validation dependencies are in a deferred section bundle.
- Google Tag Manager uses Next.js `lazyOnload`.
- Manrope and Montserrat Alternates are served as local WOFF2 files with `font-display: swap`.
- The hero image uses the original AVIF source for rendering and Next.js priority loading. Next.js image optimization is enabled for responsive image delivery. Redundant manual image preloads were removed.
- Only the first dance-class image is loaded eagerly; other carousel images load as needed. This avoids competing with the hero image on initial mobile loads.
- Schedule cards do not animate into view, avoiding the non-composited box-shadow/transform animation identified by Lighthouse.
- Deferred gallery content reserves 900 px on mobile and 800 px on desktop before its carousel loads, reducing layout shifts when the section hydrates.
- Logo image dimensions match their square rendered sizes to reserve layout space accurately.
- Existing pre-optimized AVIF and WebP image assets remain under `public/images/optimized`.

## Validation

Run a production build:

```bash
npm run build
```

Run Lighthouse against the deployed production site or a production server, using the same device profile and network conditions before and after each change. No post-change Lighthouse score has been recorded yet; the previously reported scores should not be treated as a measured result for this implementation.

Suggested targets:

| Metric | Target |
|---|---:|
| First Contentful Paint | Under 1.8 s |
| Largest Contentful Paint | Under 2.5 s |
| Total Blocking Time | Under 200 ms |
| Cumulative Layout Shift | Under 0.1 |

## Deferred section behavior

Section content is loaded on the client when it is within 100 px of the viewport. A titled placeholder reserves space and preserves the section's anchor while the component bundle loads. Verify anchor navigation and section loading on the deployed site, and include JavaScript-rendered content in SEO checks.
