import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";

function LastCodeSent() {
  const [code, setCode] = useState("// Loading last code...");

  useEffect(() => {
    axios
      .get("https://mocki.io/v1/6a2ccbde-7fb5-4b3a-a32f-da4a0d2ea2d8") // replace with your Mocki link
      .then((res) => setCode(res.data.code))
      .catch(() =>
        setCode(`// Mock fallback\nfunction hello() {\n  console.log("Hello World!");\n}`)
      );
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Last Code Sent</h2>
      <Editor
        height="400px"
        defaultLanguage="javascript"
        value={code}
        options={{ readOnly: true }}
      />
    </div>
  );
}

export default LastCodeSent;


