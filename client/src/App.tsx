import { Toaster } from "@/components/ui/toaster";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";
import { Route, Switch } from "wouter";
import { PortfolioProvider } from "./hooks/usePortfolioData";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

// ThemeProvider is mounted once, in main.tsx.
function App() {
  return (
    <PortfolioProvider>
      <Router />
      <Toaster />
    </PortfolioProvider>
  );
}

export default App;
