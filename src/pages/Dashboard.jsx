// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// function getJobs() {
//   return JSON.parse(localStorage.getItem("jobs") || "[]");
// }

// function saveJobs(jobs) {
//   localStorage.setItem("jobs", JSON.stringify(jobs));
// }

// export default function Dashboard() {
//   const navigate = useNavigate();

//   const [jobs, setJobs] = useState([]);
//   const [formOpen, setFormOpen] = useState(false);

//   const [jobId, setJobId] = useState("");
//   const [jobTitle, setJobTitle] = useState("");
//   const [ta, setTa] = useState("");

//   // Load jobs on mount
//   useEffect(() => {
//     setJobs(getJobs());
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!jobId || !jobTitle) {
//       alert("Job ID and Job Title required");
//       return;
//     }

//     const newJob = {
//       id: jobId,
//       title: jobTitle,
//       ta: ta,
//       createdAt: new Date().toLocaleString(),
//     };

//     const updated = [...jobs, newJob];
//     setJobs(updated);
//     saveJobs(updated);

//     setJobId("");
//     setJobTitle("");
//     setTa("");

//     setFormOpen(false);
//   };

//   return (
//     <div className="space-y-8">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-semibold">Jobs</h2>

//         <button
//           className="btn bg-blue-600 text-white hover:bg-blue-700"
//           onClick={() => setFormOpen(!formOpen)}
//         >
//           {formOpen ? "Close Form" : "Create New Job"}
//         </button>
//       </div>

//       {/* Collapsible Form */}
//       {formOpen && (
//         <div className="card bg-base-100 shadow-md">
//           <div className="card-body">
//             <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="label mb-1">Job ID *</label>
//                 <input
//                   value={jobId}
//                   onChange={(e) => setJobId(e.target.value)}
//                   className="input input-bordered w-full"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="label mb-1">Team / TA</label>
//                 <input
//                   value={ta}
//                   onChange={(e) => setTa(e.target.value)}
//                   className="input input-bordered w-full"
//                 />
//               </div>

//               <div className="col-span-2">
//                 <label className="label mb-1">Job Title *</label>
//                 <input
//                   value={jobTitle}
//                   onChange={(e) => setJobTitle(e.target.value)}
//                   className="input input-bordered w-full"
//                   required
//                 />
//               </div>

//               <div className="col-span-2 flex justify-end">
//                 <button className="btn bg-blue-600 text-white hover:bg-blue-700">Save Job</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Jobs Table */}
//       <div className="card bg-base-100 shadow-md">
//         <div className="card-body">
//           <h3 className="card-title">Created Jobs</h3>

//           {jobs.length === 0 ? (
//             <p className="text-lg mt-4">
//               No jobs created yet. Click on “Create New Job Button” to create new Jobs.
//             </p>
//           ) : (
//             <div className="overflow-x-auto mt-4 shadow-md">
//               <table className="table table-zebra w-full">
//                 <thead>
//                   <tr>
//                     <th>Job ID</th>
//                     <th>Title</th>
//                     <th>TA</th>
//                     <th>Created</th>
//                     <th></th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {jobs.map((j) => (
//                     <tr key={j.id}>
//                       <td>{j.id}</td>
//                       <td>{j.title}</td>
//                       <td>{j.ta || "-"}</td>
//                       <td>{j.createdAt}</td>
//                       <td>
//                         <button
//                           className="btn btn-md btn-outline"
//                           onClick={() => navigate(`/jobs/${j.id}`)}
//                         >
//                           View Job
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Pencil } from "lucide-react"; 


function getJobs() {
  return JSON.parse(localStorage.getItem("jobs") || "[]");
}

function saveJobs(jobs) {
  localStorage.setItem("jobs", JSON.stringify(jobs));
}

export default function Dashboard() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);

  const [formOpen, setFormOpen] = useState(false);

  // 🆕 Form fields
  const [jobId, setJobId] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [ta, setTa] = useState("");
  const [status, setStatus] = useState("Open"); // NEW
  const [interviewerName, setInterviewerName] = useState(""); // NEW
  const [interviewerEmail, setInterviewerEmail] = useState(""); // NEW

  const [editMode, setEditMode] = useState(false); // NEW

  // Load jobs
  useEffect(() => {
    setJobs(getJobs());
  }, []);

  const resetForm = () => {
    setJobId("");
    setJobTitle("");
    setTa("");
    setStatus("Open");
    setInterviewerName("");
    setInterviewerEmail("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!jobId || !jobTitle) {
      alert("Job ID and Job Title required");
      return;
    }

    const newJob = {
      id: jobId,
      title: jobTitle,
      ta,
      status, // NEW
      interviewerName, // NEW
      interviewerEmail, // NEW
      createdAt: new Date().toLocaleString(),
    };

    let updatedJobs;
    if (editMode) {
      // 🔥 EDIT MODE
      updatedJobs = jobs.map((job) => (job.id === jobId ? newJob : job));
    } else {
      // 🔥 CREATE MODE
      updatedJobs = [...jobs, newJob];
    }

    setJobs(updatedJobs);
    saveJobs(updatedJobs);

    resetForm();
    setEditMode(false);
    setFormOpen(false);
  };

  // 🔥 EDIT Button handler
  const handleEdit = (job) => {
    setEditMode(true);
    setFormOpen(true);

    setJobId(job.id);
    setJobTitle(job.title);
    setTa(job.ta);
    setStatus(job.status || "Open");
    setInterviewerName(job.interviewerName || "");
    setInterviewerEmail(job.interviewerEmail || "");
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Jobs</h2>

        <button
          className="btn bg-blue-600 text-white hover:bg-blue-700"
          onClick={() => {
            resetForm();
            setEditMode(false);
            setFormOpen(!formOpen);
          }}
        >
          {formOpen ? "Close Form" : "Create New Job"}
        </button>
      </div>

      {/*  Create / Edit Form */}
      {formOpen && (
        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <h3 className="text-lg font-semibold mb-2">
              {editMode ? "Edit Job" : "Create New Job"}
            </h3>

            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              {/* Job ID */}
              <div>
                <label className="label mb-1">Job ID *</label>
                <input
                  className="input input-bordered w-full"
                  value={jobId}
                  onChange={(e) => setJobId(e.target.value)}
                  required
                  disabled={editMode}
                />
              </div>

              {/* Job Title */}
              <div>
                <label className="label mb-1">Job Title *</label>
                <input
                  className="input input-bordered w-full"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  required
                />
              </div>

              {/* TA */}
              <div>
                <label className="label mb-1">Team / TA</label>
                <input
                  className="input input-bordered w-full"
                  value={ta}
                  onChange={(e) => setTa(e.target.value)}
                />
              </div>

              {/* Status Dropdown */}
              <div>
                <label className="label mb-1">Job Status *</label>
                <select
                  className="select select-bordered w-full"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="Closed">Closed</option>
                  <option value="On Hold">On Hold</option>
                </select>
              </div>

              {/*  Interviewer Name */}
              <div>
                <label className="label mb-1">Interviewer Name</label>
                <input
                  className="input input-bordered w-full"
                  value={interviewerName}
                  onChange={(e) => setInterviewerName(e.target.value)}
                />
              </div>

              {/* Interviewer Email */}
              <div>
                <label className="label mb-1">Interviewer Email</label>
                <input
                  className="input input-bordered w-full"
                  value={interviewerEmail}
                  onChange={(e) => setInterviewerEmail(e.target.value)}
                />
              </div>

              {/* Save button */}
              <div className="col-span-2 flex justify-end">
                <button className="btn bg-blue-600 text-white hover:bg-blue-700">
                  {editMode ? "Update Job" : "Save Job"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Jobs Table */}
      <div className="card bg-base-100 shadow-md">
        <div className="card-body">
          <h3 className="card-title">Created Jobs</h3>

          {jobs.length === 0 ? (
            <p className="text-lg mt-4">
              No jobs created yet. Click on “Create New Job”.
            </p>
          ) : (
            <div className="overflow-x-auto mt-4 shadow-md">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Job ID</th>
                    <th>Title</th>
                    <th>Status</th> {/* NEW */}
                    <th>Interviewer Email</th> {/* NEW */}
                    <th>Created</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((j) => (
                    <tr key={j.id}>
                      <td>{j.id}</td>
                      <td>{j.title}</td>
                      <td>{j.status}</td>
                      <td>{j.interviewerEmail || "-"}</td>
                      <td>{j.createdAt}</td>
                      <td className="flex gap-2">
                        <Eye
                          size={22}
                           className="cursor-pointer text-blue-600 hover:text-blue-800 mr-5"
                          onClick={() => navigate(`/jobs/${j.id}`)}
                        >
                          View Job
                        </Eye>

                        {/*  EDIT BUTTON */}
                        <Pencil
                          size={22}
                          className="cursor-pointer text-blue-600 hover:text-blue-800"
                          onClick={() => handleEdit(j)}
                        >
                          Edit
                        </Pencil>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
