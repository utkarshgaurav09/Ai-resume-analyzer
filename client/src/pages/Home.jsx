import { useState } from "react";
import API from "../services/api";

function Home() {
  const [result, setResult] = useState(null);

  const uploadResume = async (e) => {
    const file = e.target.files[0];

    const formData = new FormData();
    formData.append("file", file);

    const res = await API.post("/upload", formData);

    setResult(res.data);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>🤖 AI Resume Analyzer</h1>

      <input type="file" accept=".pdf" onChange={uploadResume} />

      {result && (
        <div style={{ marginTop: 30 }}>
          <h2>Results</h2>

          <p><b>Filename:</b> {result.filename}</p>

          <p><b>Words:</b> {result.word_count}</p>

          <p><b>ATS Score:</b> {result.ats_score}</p>

          <pre>{result.preview}</pre>
        </div>
      )}
    </div>
  );
}

export default Home;