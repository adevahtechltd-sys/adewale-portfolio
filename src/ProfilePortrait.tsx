import { useState } from "react";
import { profile } from "./profile";

export function ProfilePortrait() {
  const [failed, setFailed] = useState(false);
  const portrait = profile.portrait;
  const base = import.meta.env.BASE_URL;
  return (
    <figure className="profile-portrait">
      <div className="portrait-frame">
        {portrait && !failed ? (
          <img
            src={base + portrait.desktop}
            srcSet={`${base}${portrait.mobile} 480w, ${base}${portrait.desktop} 960w`}
            sizes="min(25rem, calc(100vw - 2rem))"
            width={960}
            height={1300}
            alt={portrait.alt}
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="portrait-monogram"
            role="img"
            aria-label={`${profile.name} monogram`}
          >
            <span aria-hidden="true">{profile.initials}</span>
          </div>
        )}
      </div>
      <figcaption>
        {profile.name} <span>{profile.location}</span>
      </figcaption>
    </figure>
  );
}
