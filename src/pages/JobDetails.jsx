import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AIChatModal from "../components/AIChatModal";
import JdGenerateModal from "../components/JdGenerateModal";
import { BASE_URL, ENDPOINTS } from "../../apiConfig";
import HowtoUse from "../components/HowtoUse";

function getJobFromStorage(jobId) {
  const all = JSON.parse(localStorage.getItem("jobs") || "[]");
  return all.find((j) => j.id === jobId);
}

export default function JobDetails() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [jdInput, setJdInput] = useState("");
  const [loadingMessage, setLoadingMessage] = useState("");
  const [supportMsg, setSupportMsg] = useState(false);
  const [shortlist, setShortlist] = useState([]);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [meetingDetails, setMeetingDetails] = useState(null);


  useEffect(() => {
    const j = getJobFromStorage(jobId);
    if (!j) {
      navigate("/jobs/new");
      return;
    }
    setJob(j);
  }, [jobId, navigate]);

  useEffect(() => {
    const modal = document.getElementById("chat_modal");
    if (modal) {
      modal.showModal();
      setSupportMsg(false);
    }
  }, []);

  useEffect(() => {
    if (!jdInput) return;
    const callApi = async () => {
      setLoadingMessage("Selecta AI is thinking…");
      // await new Promise((res) => setTimeout(res, 1000));
      // setLoadingMessage("Fetching candidates…");
      // await new Promise((res) => setTimeout(res, 1000));
      // setLoadingMessage("Please wait…");
      setShortlist([])
      try {
        const res = await fetch(
          "https://ai-recruitment-platform-5.onrender.com/api/ai_score_candidates/vectordb_scoring",
          // "http://127.0.0.1:8000/api/ai_score_candidates/vectordb_scoring",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              accept: "application/json",
            },
            body: JSON.stringify({ jd_text: jdInput }),
          }
        );
        const data = await res.json();
        const candidatesWithStatus = (data.ranked_candidates || []).map(
          (c) => ({
            ...c,
            candidateStatus: "Awaiting Review", // Default status
          })
        );
        console.log("AI Response:", candidatesWithStatus);
        setShortlist(candidatesWithStatus);
      } catch (error) {
        console.error("API error:", error);
      }
      setLoadingMessage("");
    };
    callApi();
  }, [jdInput]);

  const updateCandidateStatus = (candidateId, newStatus) => {
    console.log("Updating status for:", candidateId, newStatus, shortlist);
    setShortlist((prevShortlist) =>
      prevShortlist.map((c) =>
        c.candidate_id === candidateId
          ? { ...c, candidateStatus: newStatus }
          : c
      )
    );
  };

  const scheduleInterview = async (candidate) => {
    updateCandidateStatus(candidate.candidate_id, "Scheduling...");
    try {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dateStr = tomorrow.toISOString().slice(0, 10);
      const params = new URLSearchParams({
        candidate_whatsapp: "919706260223",
        interviewer_calendar_id: "primary",
        start_date: dateStr,
        end_date: dateStr,
        job_title: job.title,
        candidate_name: candidate.name,
        candidate_email:candidate.email,
      });

      const res = await fetch(
        `https://ai-recruitment-platform-5.onrender.com/api/whatsapp/propose_slots?${params}`,
        // `http://127.0.0.1:8000/api/whatsapp/propose_slots?${params}`,
        { method: "POST" }
      );

      const data = await res.json();
      console.log("WhatsApp Response:", data);
      if (data?.sent.length > 0) {
        updateCandidateStatus(candidate.candidate_id, "Interview Scheduled");
      }
      else{
        updateCandidateStatus(candidate.candidate_id, "Awaiting Review");
      }
    } catch (err) {
      console.error(err);
      updateCandidateStatus(candidate.candidate_id, "Awaiting Review");
      alert("Failed to schedule interview");
    }
  };

const fetchMeetingDetails = async (whatsappNumber) => {
  setDetailsLoading(true);
  setShowDetailsModal(true);

  try {
    const res = await fetch(
      // `http://127.0.0.1:8000/api/whatsapp/slot_status?whatsapp_number=${whatsappNumber}`
       `https://ai-recruitment-platform-5.onrender.com/api/whatsapp/slot_status?whatsapp_number=${whatsappNumber}`
    );
    const data = await res.json();
    if (!data || !data.meet_link) {
      setMeetingDetails({
        meet_link: null,
        selected_slot: null,
      });
    } else {
      setMeetingDetails({
        meet_link: data.meet_link,
        selected_slot: data.selected_slot,
      });
    }
  } catch (err) {
    console.error(err);
    setMeetingDetails({ error: "Failed to fetch details" });
  }

  setDetailsLoading(false);
};


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card bg-base-100 shadow-md">
        <div className="card-body">
          <div className="flex items-start justify-between gap-4 ">
            <div>
              <h3 className="text-2xl font-semibold mb-1">{job?.title}</h3>
              <div className="text-sm text-muted">
                ID: <span className="font-medium">{job?.id}</span> • TA:{" "}
                {job?.ta}
              </div>
            </div>

            <div className="flex items-center gap-8">
              <button
                className="btn btn-outline"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Link copied");
                }}
              >
                Share
              </button>

              {/* AI icon */}
              <button
                className="btn btn-circle btn-xl bg-blue-600 border-none text-white"
                onClick={() => {
                  document.getElementById("chat_modal").showModal();
                  setSupportMsg(false);
                }}
              >
                🤖
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pre Fetching */}
      {!job?.jd && shortlist.length === 0 && !loadingMessage && supportMsg && (
        <HowtoUse />
      )}

      {shortlist.length > 0 && (
        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <h4 className="card-title text-xl mb-4">
              📊 Candidate Pipeline Summary:
            </h4>

            {/* 💡 CHANGE 1: Display Job Description in a collapsible element */}
            <div className="collapse collapse-arrow bg-base-200 mb-4">
              <input type="checkbox" className="peer" />
              <div className="collapse-title text-md font-medium text-blue-600">
                View Job Description (JD)
              </div>
              <div className="collapse-content">
                {/* Display the JD text from the job object */}
                <p className="text-sm whitespace-pre-wrap">
                  {job?.jd || jdInput}
                </p>
              </div>
            </div>

            {/* Key Stats Row */}
            <div className="flex items-start divide-x divide-gray-200">
              <div className="stat flex-1 px-4 text-center">
                <div className="stat-title">Shortlisted (New)</div>
                <div className="stat-value text-blue-600">
                  {shortlist?.length}
                </div>
                <div className="stat-desc">Selecta AI Recommended</div>
              </div>

              <div className="stat flex-1 px-4 text-center">
                <div className="stat-title">Awaiting Review</div>
                <div className="stat-value">
                  {
                    shortlist.filter(
                      (c) => c.candidateStatus === "Awaiting Review"
                    ).length
                  }
                </div>
                <div className="stat-desc">Action Pending</div>
              </div>

              <div className="stat flex-1 px-4 text-center">
                <div className="stat-title">Interview Scheduled</div>
                <div className="stat-value text-green-600">
                  {
                    shortlist.filter(
                      (c) =>
                        c.candidateStatus &&
                        c.candidateStatus.includes("Interview Scheduled")
                    ).length
                  }
                </div>
                <div className="stat-desc">Next step confirmed.</div>
              </div>

              <div className="stat flex-1 px-4 text-center">
                <div className="stat-title">Rejected</div>
                <div className="stat-value text-red-600">
                  {
                    shortlist.filter((c) => c.candidateStatus === "Rejected")
                      .length
                  }
                </div>
                <div className="stat-desc">Removed from pipeline.</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shortlisted Candidates */}
      {shortlist.length > 0 && (
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <h4 className="card-title mb-4">Shortlisted Candidates</h4>

            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    {/* <th>ID</th> */}
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Score Percent</th>
                    <th>AI Reasoning</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>

                <tbody>
                  {shortlist.map((c) => (
                    <tr key={c.id}>
                      {/* <td>{c.id}</td> */}
                      <td>{c.name}</td>
                      <td>{c.email}</td>
                      <td>{c.phone}</td>
                      <td>
                        <div class="badge badge-soft badge-primary">
                          {c.total_score.toFixed(2)}
                        </div>
                      </td>
                      <td>
                        <div className="w-48">{c.explanation}</div>
                      </td>
                      <td>
                        {/* <div class="badge badge-soft badge-primary p-2 espace-normal leading-snug h-auto break-words">
                          {c.candidateStatus}
                        </div> */}
                        <div
                          className={`
    badge badge-soft p-2 leading-snug h-auto break-words 
    ${c.candidateStatus === "Interview Scheduled" ? "badge-success" : ""}
    ${c.candidateStatus === "Rejected" ? "badge-error" : ""}
    ${c.candidateStatus === "Scheduling..." ? "badge-info animate-pulse" : ""}
    ${c.candidateStatus === "Awaiting Review" ? "badge-primary" : ""}
  `}
                        >
                          {c.candidateStatus}
                        </div>
                      </td>

                      <td>
                        <div className="flex gap-2">
                          <button
                            className="btn btn-md btn-outline"
                            onClick={() =>
                              updateCandidateStatus(c.candidate_id, "Rejected")
                            }
                          >
                            Reject
                          </button>
                          <button
                            className="btn btn-md  bg-blue-600 text-white"
                            onClick={() => scheduleInterview(c)}
                          >
                            Schedule Interview
                          </button>
                          <button
                            className="btn btn-sm btn-ghost text-blue-600 underline  disabled:text-gray-600 disabled:cursor-not-allowed"
                            // onClick={() =>
                            //   fetchMeetingDetails(c.phone.replace("+", ""))
                            // }
                            disabled={
                              c.candidateStatus !== "Interview Scheduled"
                            }
                            onClick={() => fetchMeetingDetails(919706260223)}
                          >
                            Details
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {loadingMessage && (
        <div className="alert  bg-blue-600 shadow-md my-3 flex items-center gap-3 text-white">
          <span className="loading loading-spinner loading-md"></span>
          <span>{loadingMessage}</span>
        </div>
      )}

      {/* Modals */}
      <AIChatModal
        onSend={(text) => setJdInput(text)}
        onClose={() => setSupportMsg(true)}
      />
      <JdGenerateModal />

      {/* 🔹 Meeting Details Modal */}
      {showDetailsModal && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-lg space-y-4">
            <h3 className="font-bold text-xl">Interview Details</h3>

            {/* 🔹 Loading state */}
            {detailsLoading ? (
              <div className="flex gap-2 items-center text-blue-600">
                <span className="loading loading-spinner loading-md"></span>
                Fetching details…
              </div>
            ) : meetingDetails ? (
              <div className="space-y-3">
                <p>
                  <strong>Status:</strong>{" "}
                  {meetingDetails.selected_slot
                    ? "Slot selected"
                    : "Slot not selected yet"}
                </p>

                {/* 🔹 Meeting link if available */}
                {meetingDetails.meet_link ? (
                  <p>
                    <strong>Google Meet Link: </strong>
                    <a
                      className="text-blue-600 underline"
                      href={meetingDetails.meet_link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {meetingDetails.meet_link}
                    </a>
                  </p>
                ) : (
                  <p className="text-gray-500 italic">
                    Meeting link not generated yet
                  </p>
                )}

                {/* 🔹 Selected selected_slot if available */}
                {meetingDetails.selected_slot !== null && (
                  <p>
                    <strong>Selected Slot:</strong>{" "}
                    {new Date(
                      meetingDetails.selected_slot.start
                    ).toLocaleString()}{" "}
                    →{" "}
                    {new Date(
                      meetingDetails.selected_slot.end
                    ).toLocaleString()}
                  </p>
                )}

                {/* Reserved section for future Interviewer Feedback */}
              </div>
            ) : (
              <p className="text-gray-500 italic">
                No meeting information available.
              </p>
            )}

            <div className="modal-action">
              <button
                className="btn"
                onClick={() => setShowDetailsModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
