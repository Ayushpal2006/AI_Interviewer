import ".../styles/globals.css";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export function App() {
  return (
    <div className="h-screen w-screen flex justify-center items-center">
      <div>
        <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
          Ai Interview Kickstart
        </h2>

        <div className="p-2">
          <Input placeholder="Linkedin URL" />
        </div>

        <div className="p-2">
          <Input placeholder="Github URL" />
        </div>

        <div className="flex justify-center p-4">
          <Button>Start interview</Button>
        </div>
      </div>
    </div>
  );
}

export default App;