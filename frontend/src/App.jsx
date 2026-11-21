import { NavigationProvider, useNavigation } from "./context/NavigationContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import EnquiriesPage from "./pages/EnquiriesPage";

function AppContent() {
  const { currentPath } = useNavigation();

  return (
    <div className="min-h-screen bg-brand-offwhite text-brand-charcoal selection:bg-brand-blue/20 flex flex-col justify-between">
      <Navbar />
      <main className="flex-grow">
        {currentPath === "/enquiries" ? <EnquiriesPage /> : <HomePage />}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}
