import { Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "./components/layout/Layout";
import { buildOrganizationSchema } from "./lib/schema";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Products from "./pages/Products";
import Educonnect from "./pages/Educonnect";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { serviceDetails } from "./data/serviceDetails";

function App() {
  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(buildOrganizationSchema())}</script>
      </Helmet>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/services" element={<Services />} />
          {serviceDetails.map((service) => (
            <Route key={service.slug} path={service.slug} element={<ServiceDetail slug={service.slug} />} />
          ))}
          <Route path="/our-products" element={<Products />} />
          <Route path="/educonnect" element={<Educonnect />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  );
}

export default App;
