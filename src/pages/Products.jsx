import { PageMeta } from "../components/layout/PageMeta";
import { PageHero } from "../components/sections/PageHero";
import { ProductShowcase } from "../components/sections/ProductShowcase";
import { FinalCta } from "../components/sections/FinalCta";
import { productsSeo, productsHero, products, productsFinalCta } from "../data/products";

export default function Products() {
  return (
    <>
      <PageMeta title={productsSeo.title} description={productsSeo.description} canonical={productsSeo.canonical} />

      <PageHero eyebrow="Our Products" h1={productsHero.h1} body={productsHero.body} />

      <section className="section" style={{ paddingTop: 0 }}>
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
