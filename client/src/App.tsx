import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ModulePage from "./pages/ModulePage";
import LessonPage from "./pages/LessonPage";
import CreatorsPage from "./pages/CreatorsPage";
import TermsPage from "./pages/TermsPage";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/module/:moduleId"}>
        {(params: any) => <ModulePage moduleId={params.moduleId} />}
      </Route>
      <Route path={"/lesson/:moduleId/:lessonId"}>
        {(params: any) => <LessonPage moduleId={params.moduleId} lessonId={params.lessonId} />}
      </Route>
      <Route path={"/creators"} component={CreatorsPage} />
      <Route path={"/terms"} component={TermsPage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
