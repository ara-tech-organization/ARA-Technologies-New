import { PageMeta } from "../components/layout/PageMeta";
import { ProductsHero } from "../components/sections/ProductsHero";
import { ProductShowcase } from "../components/sections/ProductShowcase";
import { FinalCta } from "../components/sections/FinalCta";
import { productsSeo, productsHero, products, productsFinalCta } from "../data/products";

export default function Products() {
  return (
    <div className="live-theme">
      <PageMeta title={productsSeo.title} description={productsSeo.description} canonical={productsSeo.canonical} />

      <ProductsHero
        eyebrow="Our Products"
        h1={productsHero.h1}
        body={productsHero.body}
        primaryCta={{ label: "Talk to Us", type: "phone" }}
        secondaryCta={{ label: "Chat Now", type: "whatsapp" }}
      />

      <section className="section">
        <div className="container">
          <ProductShowcase products={products} />
        </div>
      </section>

      <FinalCta
        heading={productsFinalCta.h2}
        body={productsFinalCta.body}
        primaryCta={productsFinalCta.primaryCta}
        secondaryCta={productsFinalCta.secondaryCta}
      />
    </div>
  );
}
