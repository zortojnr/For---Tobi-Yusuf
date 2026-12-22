import type { Metadata } from "next";
import Image from "next/image";
import { getSiteUrl } from "@/lib/data/site";
import { SITE_IMAGES } from "@/lib/data/site-images";

const AUDIO_SRC = "/assets/audio/a-note-from-tobi.mp3";

export const metadata: Metadata = {
  title: "A Note for You",
  description: "A personal welcome and audio message from Tobi Yusuf.",
  alternates: {
    canonical: `${getSiteUrl()}/begin`,
  },
};

export default function BeginPage() {
  return (
    <main className="begin-page">
      <div className="begin-shell">
        <Image
          className="begin-logo"
          src={SITE_IMAGES.siteLogo}
          alt="Tobi Yusuf logo"
          width={240}
          height={160}
          priority
        />
        <p className="begin-brand">Tobi Yusuf</p>

        <section className="begin-welcome" aria-labelledby="begin-title">
          <p className="begin-eyebrow">A personal welcome</p>
          <h1 id="begin-title">I’m so glad you’re here.</h1>
          <p className="begin-intro">
            You found your way here through my card. I’ve recorded a little
            message for you. Take a moment and press play when you’re ready.
          </p>

          <div className="begin-audio-card">
            <p className="begin-audio-label">A note from Tobi</p>
            <audio
              className="begin-audio"
              src={AUDIO_SRC}
              controls
              preload="auto"
              aria-label="Audio message from Tobi Yusuf"
            />
            <a
              className="begin-audio-link"
              href={AUDIO_SRC}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the audio in a new tab
            </a>
          </div>
        </section>

        <p className="begin-signoff">With warmth, Tobi</p>
      </div>
    </main>
  );
}
