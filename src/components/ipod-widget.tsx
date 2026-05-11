"use client";

export function IPodWidget({ className }: { className?: string }) {
  return (
    <div className={className}>
      <iframe
        style={{ borderRadius: 12 }}
        src="https://open.spotify.com/embed/playlist/3FTXm4q37PD9n9Ng1SOw1W?utm_source=generator&theme=0"
        width="300"
        height="380"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        className="mx-auto"
      />
    </div>
  );
}
