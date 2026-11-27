import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Labs",
  description: "AR, 3D and browser experiments from 3logiq.",
  alternates: { canonical: "/labs/" },
};

const labs = [
  {
    href: "/new-year/",
    title: "Aluth Avurudda Avatar",
    tags: "WebAR · MediaPipe Holistic · three.js",
    body: "A Sinhala and Tamil New Year experience. Your webcam drives a 3D avatar in real time, entirely in the browser.",
  },
];

export default function Labs() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
      <p className="text-sm font-medium text-brand">Labs</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Experiments</h1>
      <p className="mt-5 max-w-2xl text-lg text-mute">
        Prototypes in AR, 3D and real-time tracking. They need a modern browser, and some need camera access.
      </p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {labs.map((l) => (
          <a key={l.href} href={l.href} className="group rounded-2xl border border-line bg-panel p-6 transition hover:border-brand/60">
            <p className="text-xs text-mute">{l.tags}</p>
            <h2 className="mt-2 text-xl font-semibold group-hover:text-brand">{l.title}</h2>
            <p className="mt-2 text-sm text-mute">{l.body}</p>
            <p className="mt-4 text-sm font-medium text-brand">Open →</p>
          </a>
        ))}
      </div>
    </div>
  );
}
