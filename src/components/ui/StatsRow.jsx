import { StatBlockStatic } from "./StatBlock";
import "./StatsRow.css";

export function StatsRow({ stats }) {
  return (
    <div className="stats-row">
      {stats.map((s) => (
        <StatBlockStatic key={s.label} value={s.value} label={s.label} />
      ))}
    </div>
  );
}
