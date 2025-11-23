import React, { useEffect, useState } from "react";
import JDGenerateModal from "../components/JdGenerateModal";

const GenerateJD = () => {
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  useEffect(() => {
    const modal = document.getElementById(
      "jd_form_modal"
    ) as HTMLDialogElement | null;
    if (modal) {
      modal.showModal();
    }
  }, []);

  return (
    <div>
      {showGenerateModal && (
        <div className="flex justify-end">
          <button
            className="btn bg-blue-600 text-white hover:bg-blue-700"
            onClick={() =>
              document.getElementById("jd_form_modal")?.showModal()
            }
          >
            Open JD Modal
          </button>
        </div>
      )}

      <div className=" flex justify-center mt-20">
        <div className="bg-base-100 border border-base-300 rounded-xl p-10 w-2/3 shadow">
          <h2 className="text-2xl font-bold mb-4 text-center">
            📄 Generate Draft JD with Selecta AI
          </h2>
          <ul className="text-md space-y-4 text-gray-700">
            <li>
              1. Click the <strong>Open JD Modal</strong> and provide required details.
            </li>
            <li>
              2. <strong>Selecta AI</strong> will generated draft JD based on your inputs.
            </li>
            <li>
              3. Review and customize the generated JD as needed.
            </li>
          </ul>
        </div>
      </div>
      <JDGenerateModal onClose={() => setShowGenerateModal(true)} />
    </div>
  );
};

export default GenerateJD;
