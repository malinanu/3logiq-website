import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Labs",
  description: "AR and browser experiments from 3logiq.",
  alternates: { canonical: "/labs/" },
};

const labs = [
  {
    href: "/new-year/",
    title: "Aluth Avurudda avatar",
    tags: "WebAR · MediaPipe Holistic · three.js",
    body: "A Sinhala and Tamil New Year experience: your webcam drives a 3D avatar in real time, in the browser. It asks for camera access.",
  },
];

export default function Labs() {
  return (
    <article className="page">
      <div className="wrap">
        <p className="t-label muted">Labs</p>
        <h1>Experiments in AR and 3D</h1>
        <p className="t-lead">Prototypes we build to test what a browser can do. Some become features in our products.</p>
        <ul className="rows page-list">
          {labs.map((l) => (
            <li key={l.href}>
              <a className="rows__name" href={l.href}>{l.title}</a>
              <p>{l.body}</p>
              <span className="rows__value">{l.tags}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
