import { type PageProps } from "$fresh/server.ts";

export default function App({ Component }: PageProps) {
  return (
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/png" href="favicon.ico" />
        <title>CRAVITY Heardle</title>
        <link rel="stylesheet" href="/styles.css" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://onrender.com" />
        <meta property="og:title" content="🎧 CRAVITY Heardle 🌌" />
        <meta
          property="og:description"
          content="Guess the CRAVITY song (updated to sonorous era) from as short an audio clip as possible. New song every day."
        />
        <meta
          property="og:image"
          content="https://onrender.com/preview_poster.webp"
        />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body>
        <Component />
      </body>
    </html>
  );
}
