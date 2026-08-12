import "./Marquee.css";

export function Marquee({ items, speed = 32 }) {
  return (
    <div className="marquee" style={{ "--marquee-duration": `${speed}s` }}>
      <div className="marquee__track">
        {[...items, ...items].map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
