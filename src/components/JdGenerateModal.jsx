import { useState } from "react";
import { Copy } from "lucide-react"; // Install if needed: npm install lucide-react

export default function JDGenerateModal({onClose}) {
  const [skills, setSkills] = useState("");
  const [exp, setExp] = useState("");
  const [loc, setLoc] = useState("");
  const [notice, setNotice] = useState("");
  const [extra, setExtra] = useState("");
  const [generatedJD, setGeneratedJD] = useState("");
  const [loading, setLoading] = useState(false);
  const isFormValid = skills.trim() !== "" && exp.trim() !== "" && loc.trim() !== "";


  const handleGenerate = async () => {
    setLoading(true);
    setGeneratedJD("");
    try {
      const payload = {
        skills,
        exp,
        loc,
        notice,
        extra,
      };

      const res = await fetch(
        "https://ai-recruitment-platform-5.onrender.com/api/ai/generate_jd",
        //  "http://127.0.0.1:8000/api/ai/generate_jd",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            accept: "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();
      console.log("JD Generation response:", data);
      document.getElementById("jd_form_modal").showModal();
      const jd = JSON.parse(data.jd_text); // <-- FIX

      // Format into a nice readable block
      const formatted = `
${jd.description}

\n**Responsibilities:**\n${jd?.responsibilities?.map((r) => "- " + r).join("\n")}

\n**Required Skills:**\n${jd.required_skills?.map((s) => "- " + s)?.join("\n")}

\n**Preferred Skills:**\n${jd.preferred_skills?.map((s) => "- " + s)?.join("\n")}`.trim();

      setGeneratedJD(formatted);
    } catch (err) {
      console.error("JD generation error:", err);
      setGeneratedJD("Error generating JD. Please try again.");
    }
    setLoading(false);
  };

  return (
    <dialog id="jd_form_modal" className="modal shadow-md">
      <div className="modal-box max-w-xl">
        <div className="flex justify-center">
          <h3 className="font-bold text-xl mb-4">Generate JD</h3>
        </div>


        {/* JD Input Form */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label mb-1">Skills *</label>
            <input
              className="input input-bordered w-full"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
          </div>

          <div>
            <label className="label mb-1">Experience (yrs) *</label>
            <input
              className="input input-bordered w-full"
              value={exp}
              onChange={(e) => setExp(e.target.value)}
            />
          </div>

          <div>
            <label className="label mb-1">Location *</label>
            <input
              className="input input-bordered w-full"
              value={loc}
              onChange={(e) => setLoc(e.target.value)}
            />
          </div>

          <div>
            <label className="label mb-1">Notice Period</label>
            <input
              className="input input-bordered w-full"
              value={notice}
              onChange={(e) => setNotice(e.target.value)}
            />
          </div>

          <div className="col-span-2">
            <label className="label mb-1">Additional Info</label>
            <textarea
              className="textarea textarea-bordered w-full"
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
            ></textarea>
          </div>
        </div>

        {/* Generate button */}
        <div className="modal-action">
          <button
            className="justify-center btn  bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-600 disabled:border-gray-300 disabled:cursor-not-allowed"
            onClick={handleGenerate}
            disabled={!isFormValid || loading}
          >
            Generate
          </button>

          <form method="dialog">
            <button className="btn" onClick={onClose}>Close</button>
          </form>
        </div>

        {loading && (
          <div className="my-4 flex items-center gap-3 text-blue-600">
            <span className="loading loading-spinner loading-md"></span>
            <span>Selecta Ai is generating draft JD… Please wait</span>
          </div>
        )}

        {/* Generated JD Output */}
        {generatedJD && (
          <div className="mt-4 border rounded-lg p-4 bg-base-200">
            {/* Title + Copy Button */}
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-semibold">Generated Job Description</h4>

              <button
                className="btn btn-xs btn-ghost"
                onClick={() => navigator.clipboard.writeText(generatedJD)}
              >
                <Copy size={16} />
              </button>
            </div>

            {/* JD Output */}
            <textarea
              className="textarea textarea-bordered w-full h-48"
              value={generatedJD}
              readOnly
            ></textarea>

            {/* Insert into Chat */}
            {/* <div className="flex justify-end mt-3">
              <button
                className="btn btn-primary"
                onClick={() => {
                  document.getElementById("chat_modal").showModal();
                }}
              >
                Insert into Chat
              </button>
            </div> */}
          </div>
        )}
      </div>
    </dialog>
  );
}
