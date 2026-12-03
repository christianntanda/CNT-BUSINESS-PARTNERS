import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EcosystemSection } from './components/EcosystemSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IndustriesSection } from './components/IndustriesSection';
import { LegalDocumentView } from './components/LegalDocumentView';
import { Navbar } from './components/Navbar';
import { ProductDetailView } from './components/ProductDetailView';
import { ProductsSection } from './components/ProductsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseAndVisionSection } from './components/WhyChooseAndVisionSection';
import { DIGITAL_PRODUCTS, ENQUIRY_TYPES, type DigitalProduct } from './data/ecosystemData';
import { LEGAL_DOCUMENTS, type LegalDocSlug } from './data/legalData';

type RouteState =
  | { view: 'home' }
  | { view: 'product'; product: DigitalProduct }
  | { view: 'legal'; slug: LegalDocSlug };

function parseLocationRoute(pathname: string): RouteState {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized.startsWith('/products/')) {
    const slug = normalized.slice('/products/'.length);
    const matched = DIGITAL_PRODUCTS.find((p) => p.slug === slug);
    if (matched) {
      return { view: 'product', product: matched };
    }
  }
  if (normalized.startsWith('/legal/')) {
    const slug = normalized.slice('/legal/'.length) as LegalDocSlug;
    if (slug in LEGAL_DOCUMENTS) {
      return { view: 'legal', slug };
    }
  }
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseLocationRoute(window.location.pathname),
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedEnquiryType, setSelectedEnquiryType] = useState<string>(ENQUIRY_TYPES[0]);
  const [preselectedNote, setPreselectedNote] = useState<string>('');

  // Sync browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseLocationRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update SEO document title & description dynamically per view
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (route.view === 'product') {
      document.title = `${route.product.name} | CNT Business Partners`;
      metaDesc?.setAttribute('content', route.product.shortDescription);
    } else if (route.view === 'legal') {
      const doc = LEGAL_DOCUMENTS[route.slug];
      document.title = `${doc.title} | CNT Business Partners`;
      metaDesc?.setAttribute('content', doc.subtitle);
    } else {
      document.title = 'CNT Business Partners | Intelligent Digital Solutions';
      metaDesc?.setAttribute(
        'content',
        'CNT Business Partners (Pty) Ltd develops intelligent digital platforms, AI automation, and software solutions powered by CNTPartner OS Builder, CNTEstates, CNTCollect, and CNTAds.',
      );
    }
  }, [route]);

  // Track active section on homepage scroll
  useEffect(() => {
    if (route.view !== 'home') {
      setActiveSection(route.view === 'product' ? 'products' : '');
      return;
    }

    const sectionIds = ['home', 'about', 'products', 'services', 'industries', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route.view]);

  const scrollToSection = useCallback((sectionId: string) => {
    const scrollNow = () => {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (route.view !== 'home') {
      window.history.pushState({}, '', '/');
      setRoute({ view: 'home' });
      requestAnimationFrame(() => {
        setTimeout(scrollNow, 60);
      });
    } else {
      scrollNow();
    }
  }, [route.view]);

  const navigateToProduct = useCallback((product: DigitalProduct) => {
    window.history.pushState({}, '', `/products/${product.slug}`);
    setRoute({ view: 'product', product });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToLegal = useCallback((slug: LegalDocSlug) => {
    window.history.pushState({}, '', `/legal/${slug}`);
    setRoute({ view: 'legal', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openContactWithTopic = useCallback(
    (enquiryType: string, note = '') => {
      setSelectedEnquiryType(enquiryType);
      setPreselectedNote(note);
      scrollToSection('contact');
    },
    [scrollToSection],
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigateSection={scrollToSection}
        onGetInTouch={() => openContactWithTopic(ENQUIRY_TYPES[0])}
      />

      <main id="main-content" className="flex-1">
        {route.view === 'product' ? (
          <ProductDetailView
            product={route.product}
            onBackHome={() => scrollToSection('products')}
            onEnquire={(enquiryType, note) => openContactWithTopic(enquiryType, note)}
            onSelectProduct={navigateToProduct}
          />
        ) : route.view === 'legal' ? (
          <LegalDocumentView
            slug={route.slug}
            onSelectLegal={navigateToLegal}
            onBackHome={() => scrollToSection('home')}
            onContactUs={() => openContactWithTopic(ENQUIRY_TYPES[0])}
          />
        ) : (
          <>
            <HeroSection
              onExploreSolutions={() => scrollToSection('products')}
              onPartnerWithUs={() =>
                openContactWithTopic('Strategic Partnership Opportunity')
              }
            />

            <AboutSection onLearnMore={() => scrollToSection('vision')} />

            <ProductsSection
              onSelectProduct={navigateToProduct}
              onEnquireProduct={(enquiryType) => openContactWithTopic(enquiryType)}
            />

            <EcosystemSection
              onSelectProduct={navigateToProduct}
              onDiscussCustomSolution={() =>
                openContactWithTopic(
                  'Digital Services & Transformation',
                  'a new digital product within the CNT ecosystem',
                )
              }
            />

            <ServicesSection
              onEnquireService={(serviceTitle) =>
                openContactWithTopic('Digital Services & Transformation', serviceTitle)
              }
            />

            <IndustriesSection />

            <WhyChooseAndVisionSection
              onExploreSolutions={() => scrollToSection('products')}
              onContactUs={() => openContactWithTopic(ENQUIRY_TYPES[0])}
            />

            <ContactSection
              selectedEnquiryType={selectedEnquiryType}
              preselectedNote={preselectedNote}
            />
          </>
        )}
      </main>

      <Footer
        onNavigateSection={scrollToSection}
        onSelectProduct={navigateToProduct}
        onSelectLegal={navigateToLegal}
      />
    </div>
  );
}
