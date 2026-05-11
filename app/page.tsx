import TopBar from '@/components/TopBar';
import PromptBox from '@/components/dashboard/PromptBox';
import RequestHeader from '@/components/dashboard/RequestHeader';
import DesignGrid from '@/components/dashboard/DesignGrid';

export default function Dashboard() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F2F4' }}>
      <TopBar />
      <div className="px-8 pb-8 pt-3">
        <PromptBox />
        <RequestHeader />
        <DesignGrid />
      </div>
    </div>
  );
}