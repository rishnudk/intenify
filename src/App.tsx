import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/Navbar';
import GridBackground from './components/GridBackground';
import Hero from './sections/Hero';
import DomainSelection from './sections/DomainSelection';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <main className="min-h-screen relative bg-[#fcfcfc] text-gray-900 overflow-x-hidden selection:bg-primary/20 selection:text-primary">
        <Navbar />
        <div className="relative">
          <GridBackground />
          <Hero />
          <DomainSelection />
        </div>
        
        {/* Subtle bottom border to define the page end */}
        <footer className="py-12 border-t border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-6 text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} Intenify. All rights reserved.
          </div>
        </footer>
      </main>
    </QueryClientProvider>
  );
}

export default App;
