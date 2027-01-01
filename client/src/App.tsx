import { Suspense, lazy, useEffect } from "react";
import { Redirect, Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/site/Layout";
import Home from "./pages/Home";
/* Route-level splitting: Home stays in the critical bundle; every other route
   loads on demand. Toaster/TooltipProvider were removed — no toast() call and
   no <Tooltip> exist anywhere in the app (verified), so this drops sonner,
   next-themes and @radix-ui tooltip/popper from the homepage bundle. */
const Work = lazy(() => import("./pages/Work"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const Services = lazy(() => import("./pages/Services"));
const Offers = lazy(() => import("./pages/Offers"));
const OfferDetail = lazy(() => import("./pages/OfferDetail"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const FreeReview = lazy(() => import("./pages/FreeReview"));
const Answers = lazy(() => import("./pages/Answers"));
const Privacy = lazy(() => import("./pages/Privacy"));
/* Owner console for the AI sales team. Deliberately unlisted: no nav link,
   no sitemap entry, noindex from the page itself. Bookmark /sales-team. */
const SalesTeam = lazy(() => import("./pages/SalesTeam"));
const NotFound = lazy(() => import("./pages/NotFound"));

/** Layout opens every page at the top. A link like /services#copywriting should
 *  open at that service instead. This sits inside <Suspense> so that it runs
 *  once the page has loaded and the section exists. */
function ScrollToSection() {
  const [loc] = useLocation();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, [loc]);
  return null;
}

function Router() {
  return (
    <Suspense fallback={null}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/projects" component={Work} />
        <Route path="/projects/:slug" component={CaseStudy} />
        {/* legacy /work URLs keep working */}
        <Route path="/work">
          <Redirect to="/projects" />
        </Route>
        <Route path="/work/:slug">
          {p => <Redirect to={`/projects/${p.slug}`} />}
        </Route>
        <Route path="/services" component={Services} />
        <Route path="/offers" component={Offers} />
        <Route path="/offers/:slug" component={OfferDetail} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route path="/free-review" component={FreeReview} />
        <Route path="/answers" component={Answers} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/sales-team" component={SalesTeam} />
        <Route component={NotFound} />
      </Switch>
      <ScrollToSection />
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <Layout>
          <Router />
        </Layout>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
