import { Background } from "./components/Background";
import { TextEditor } from "./pages/TextEditor";
import { useBackground } from "./hooks/useBackground";

export default function App() {
  const bgApi = useBackground();
  return (
    <div className="min-h-screen text-text flex flex-col">
      <Background {...bgApi.bg} />
      <TextEditor bgApi={bgApi} />
    </div>
  );
}