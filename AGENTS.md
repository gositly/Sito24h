# Project architecture

- Manage route-specific robots, canonical and og:url tags through RouteMetadata under HelmetProvider and BrowserRouter; keep the static head free of canonical tags to avoid duplicates and keep indexing decisions consistent across navigation.
- Keep the existing sitemap as a static public file; update it in place rather than introducing a generator for static routes.
- Keep the homepage Service/Offer JSON-LD alongside Organization metadata in index.html so the service information is available in the initial HTML; keep its offer consistent with the displayed plan and VAT treatment.
- Serve optimized media through asset pointers with explicit intrinsic image dimensions; this keeps downloads small and reserves layout space.
- The hero has no video or photo: a light background with a lavender grid, a soft glow and the circular logo, visible immediately (no entrance fade) to keep the mobile Speed Index low. Serve phone-sized image variants through srcSet.
