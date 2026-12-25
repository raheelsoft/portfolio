import { Toaster } from "@/components/ui/toaster";
import CaseStudy from "@/pages/CaseStudy";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";
import WorkIndex from "@/pages/WorkIndex";
import { MotionConfig } from "framer-motion";
import { Route, Switch } from "wouter";

// ThemeProvider is mounted once, in main.tsx.
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/work" component={WorkIndex} />
        <Route path="/work/:slug" component={CaseStudy} />
        <Route component={NotFound} />
      </Switch>
      <Toaster />
    </MotionConfig>
  );
}
