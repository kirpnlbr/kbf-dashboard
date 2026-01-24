import { Header } from '@/components/header';
import { DirectorySection } from '@/components/directory/directory-section';
import { RoadmapsSection } from '@/components/roadmaps/roadmaps-section';
import { PrioritiesSection } from '@/components/priorities/priorities-section';
import { getDirectory, getPriorities } from '@/lib/data';

export default function Home() {
  const directoryData = getDirectory();
  const priorities = getPriorities();

  return (
    <main className="min-h-screen bg-olive-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        <Header />
        <DirectorySection data={directoryData} />
        <RoadmapsSection />
        <PrioritiesSection priorities={priorities} />
      </div>
    </main>
  );
}
