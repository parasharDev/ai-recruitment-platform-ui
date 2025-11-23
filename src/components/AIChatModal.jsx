import { useState, useEffect, useRef } from "react";
import { Send } from "lucide-react";

export default function AIChatModal({ onSend, onClose }) {
  const [input, setInput] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'; 
      const newHeight = textareaRef.current.scrollHeight;
      const maxHeight = 120;
      textareaRef.current.style.height = `${Math.min(newHeight, maxHeight)}px`;
    }
  }, [input]);

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
    document.getElementById("chat_modal").close();
  };

  return (
    <dialog id="chat_modal" className="modal shadow-lg">
      <div className="modal-box max-w-3xl relative">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-2xl mb-4 flex items-center gap-3">
            <span className="text-3xl">🤖</span> Selecta AI – Job Assistant
          </h3>
          <button
            className="cursor-pointer px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-600 hover:bg-blue-200"
            onClick={() => document.getElementById("jd_form_modal").showModal()}
          >
            Generate JD
          </button>
        </div>
        {/* --- ChatGPT-style Input Bar --- */}
        <div className="mt-5">
          <div className="relative group">
            <div
              className="absolute inset-0 rounded-3xl m-[-2px] p-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative flex items-center bg-white rounded-3xl px-4 py-2 gap-2 shadow-md">
              {/* Input */}
              <textarea
                ref={textareaRef} 
                className="flex-1 bg-transparent outline-none text-gray-700 resize-none  px-2" 
                placeholder="Enter Job Description..."
                rows={1} 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{ minHeight: '40px', lineHeight: '20px', padding: '10px 0' }} // Set minimum height for 1 line
              />

              {/* Send Button */}
              <button
                className="bg-blue-600 cursor-pointer text-white rounded-full w-8 h-8 flex items-center justify-center ml-1 hover:bg-blue-700"
                onClick={handleSend}
              >
                <Send size={15} />
              </button>
            </div>
          </div>
        </div>

        

        {/* Close Button */}
        <div className="modal-action">
          <form method="dialog">
            <button className="btn" onClick={onClose}>
              Close
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
}
