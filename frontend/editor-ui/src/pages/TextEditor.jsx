import {Header} from "../layout/Header";
import {Editor} from "../layout/Editor";
import {Footer} from "../layout/Footer";

export const TextEditor = () => {
  return (
    <div className="flex flex-col min-h-screen bg-bg text-text">
      <Header />
      <Editor />
      <Footer />
    </div>
  )
};

