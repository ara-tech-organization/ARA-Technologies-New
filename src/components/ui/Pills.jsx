import { accentAt } from "../../lib/accents";
import "./Pills.css";

export function Pills({ items }) {
  return (
    <ul className="pills">
      {items.map((item, i) => (
        <li
          className="pills__item"
          key={typeof item === "string" ? item : item.title}
          style={{ "--item-accent": accentAt(i) }}
        >
          {typeof item === "string" ? item : item.title}
        </li>
      ))}
    </ul>
  );
}
