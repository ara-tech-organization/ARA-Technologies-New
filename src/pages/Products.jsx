import { PageMeta } from "../components/layout/PageMeta";
import { ProductsHero } from "../components/sections/ProductsHero";
import { ProductShowcase } from "../components/sections/ProductShowcase";
import { FinalCta } from "../components/sections/FinalCta";
import { productsSeo, productsHero, products, productsFinalCta } from "../data/products";
import { trustStats } from "../data/brand";

export default function Products() {
  return (
    <>
      <PageMeta title={productsSeo.title} description={productsSeo.description} canonical={productsSeo.canonical} />

      <ProductsHero
        eyebrow="Our Products"
        h1={productsHero.h1}
        body={productsHero.body}
        primaryCta={{ label: "Talk to Us", type: "phone" }}
        secondaryCta={{ label: "Chat Now", type: "whatsapp" }}
        stats={trustStats}
        products={products}
      />

      <section className="section">
        <div className="container">
          <ProductShowcase products={products} />
        </div>
      </section>

      <FinalCta
        heading="Interested in Our Products?"
        body={productsFinalCta.body}
        primaryCta={productsFinalCta.primaryCta}
        secondaryCta={productsFinalCta.secondaryCta}
      />
    </>
  );
}
