import { CubeCanvas } from "./CubeCanvas";
import { Sidebar } from "./Sidebar";

export function AppLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <Sidebar />
      <main className="relative h-full min-w-0 flex-1 overflow-hidden">
        <CubeCanvas />
      </main>
    </div>
  );
}
