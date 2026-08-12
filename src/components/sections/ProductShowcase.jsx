import { motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { MockDashboard } from "../ui/MockDashboard";
import { useScrollParallax } from "../../lib/useScrollParallax";
import "./ProductShowcase.css";

const TONES = ["surface", "red", "dark"];

function ParallaxVisual({ children, distance = 34 }) {
  const [ref, y] = useScrollParallax(distance);
  return (
    <div ref={ref} className="product-feature__visual-frame">
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

export function ProductShowcase({ products }) {
  return (
    <div className="product-showcase">
      {products.map((product, i) => (
        <article className={`product-feature ${i % 2 === 1 ? "product-feature--reverse" : ""}`} key={product.name}>
          <Reveal as="div" direction={i % 2 === 1 ? "right" : "left"} className="product-feature__visual">
            <ParallaxVisual>
              <MockDashboard tone={TONES[i % TONES.length]} variant={i % 2 === 0 ? "full" : "rows"} />
            </ParallaxVisual>
          </Reveal>
          <Reveal as="div" delay={0.1} className="product-feature__text">
            <span className="eyebrow">{product.tag}</span>
            <h2>{product.name}</h2>
            <p>{product.body}</p>
            <ul>
              {product.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Button label={product.cta} type="phone" variant="outline" />
          </Reveal>
        </article>
      ))}
    </div>
  );
}
