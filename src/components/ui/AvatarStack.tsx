import type { CSSProperties } from "react";
import styles from "./AvatarStack.module.css";

export type Person = {
  name: string;
  /** Photo path, e.g. /images/team/priya.jpg. Without it, initials are shown. */
  src?: string;
  /** Background colour behind the initials. */
  color?: string;
};

const initials = (name: string) =>
  name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export default function AvatarStack({
  people,
  size = 30,
  overlap = 9,
}: {
  people: Person[];
  size?: number;
  overlap?: number;
}) {
  return (
    <div
      role="group"
      aria-label={people.map((p) => p.name).join(", ")}
      className={styles.stack}
      style={{ "--size": `${size}px`, "--overlap": `${overlap}px` } as CSSProperties}
    >
      {people.map((p, i) => (
        <span
          key={p.name}
          className={styles.item}
          // left-most avatar sits on top
          style={{ "--i": i, zIndex: people.length - i } as CSSProperties}
        >
          <span
            className={styles.avatar}
            style={{
              backgroundImage: p.src ? `url(${p.src})` : undefined,
              backgroundColor: p.src ? undefined : p.color ?? "#555",
            }}
          >
            {!p.src && initials(p.name)}
          </span>
        </span>
      ))}
    </div>
  );
}
