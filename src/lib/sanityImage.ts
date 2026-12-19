import imageUrlBuilder from "@sanity/image-url";

// Image URLs for Sanity assets without @sanity/client. Builds the same URLs
// as `urlFor` in ./sanity (same project and dataset) but keeps the client,
// rxjs and get-it (~85 KB of JS) out of browser bundles that only need URLs.
const builder = imageUrlBuilder({ projectId: "25tuybj3", dataset: "production" });

type SanityImageSource = Parameters<typeof builder.image>[0];

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
