import { Header } from '@/components/header';
import { DirectorySidebar } from '@/components/directory/directory-sidebar';
import { RoadmapsSection } from '@/components/roadmaps/roadmaps-section';
import { PrioritiesSection } from '@/components/priorities/priorities-section';
import { getDirectory, getPriorities } from '@/lib/data';

export default function Home() {
  const directoryData = getDirectory();
  const priorities = getPriorities();

  return (
    <div className="min-h-screen bg-olive-50">
      {/* Desktop: Sidebar layout | Mobile: Stacked layout */}
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar - hidden on mobile, shown on desktop */}
        <aside className="hidden lg:block lg:w-72 xl:w-80 lg:flex-shrink-0 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto border-r border-olive-200 bg-olive-100/50">
          <div className="p-6">
            <DirectorySidebar data={directoryData} />
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <div className="px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
            <div className="space-y-10">
              <Header />
              <PrioritiesSection priorities={priorities} />
              <RoadmapsSection />
            </div>
          </div>

          {/* Mobile directory - shown at bottom on mobile only */}
          <div className="lg:hidden px-4 sm:px-6 pb-8">
            <DirectorySidebar data={directoryData} />
          </div>
        </main>
      </div>
    </div>
  );
}
