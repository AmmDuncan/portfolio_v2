import Head from "next/head";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "../data/site";

/** Title, description, canonical URL, Open Graph and Twitter card tags for one page. */
export function Seo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  shareTitle = title,
  shareDescription = description,
  noindex = false,
}) {
  const url = new URL(path, SITE_URL).toString();
  const imageUrl = new URL(image.src, SITE_URL).toString();
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={shareTitle} />
      <meta property="og:description" content={shareDescription} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content={String(image.width)} />
      <meta property="og:image:height" content={String(image.height)} />
      <meta property="og:image:alt" content={image.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={shareTitle} />
      <meta name="twitter:description" content={shareDescription} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={image.alt} />
    </Head>
  );
}
