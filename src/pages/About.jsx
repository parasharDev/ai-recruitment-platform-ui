export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-blue-700">About Selecta AI</h1>

      {/* Intro Section */}
      <div className="card bg-base-100 shadow-sm p-6 leading-relaxed">
        <p className="text-lg">
          <span className="font-semibold">Selecta AI</span> is an 
          <span className="font-semibold"> in-house AI-powered hiring platform </span>
          developed exclusively for <span className="font-semibold">XYZ Company</span>.
          It is built to modernize internal recruitment processes, reduce manual hiring
          effort, and ensure faster and more accurate talent selection across the organization.
        </p>
      </div>

      {/* Purpose */}
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold">Purpose of Selecta AI</h2>

        <div className="card bg-base-100 shadow-sm p-6">
          <p>
            Selecta AI was designed to support XYZ Company’s Talent Acquisition teams
            with advanced automation, structured candidate evaluation, and intelligent
            recommendations. It enables recruiters, hiring managers, and internal teams
            to collaborate efficiently and make data-driven decisions with confidence.
          </p>
        </div>
      </div>

      {/* Capabilities */}
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold">Key Capabilities</h2>

        <div className="card bg-base-100 shadow-sm p-6 space-y-3">
          <ul className="list-disc list-inside space-y-2">
            <li>AI-driven job description creation for internal roles.</li>
            <li>Automated resume parsing and structured data extraction.</li>
            <li>Candidate ranking using role-based fitment scoring.</li>
            <li>Fast shortlisting for urgent and high-volume requirements.</li>
            <li>Pipeline visibility for TA teams and hiring managers.</li>
            <li>Centralized internal hiring insights and analytics.</li>
          </ul>
        </div>
      </div>

      {/* Why This Platform Was Developed */}
      {/* <div className="space-y-3">
        <h2 className="text-2xl font-semibold">
          Why Selecta AI Was Developed
        </h2>

        <div className="card bg-base-100 shadow-sm p-6 space-y-3">
          <p>
            Recruitment at XYZ Company involves multiple teams, high applicant volumes,
            and diverse skill requirements. Selecta AI was built to solve internal challenges such as:
          </p>

          <ul className="list-disc list-inside space-y-2">
            <li>Manual JD creation inconsistencies across departments</li>
            <li>Time-consuming resume screening processes</li>
            <li>Difficulty identifying the best-fit candidates quickly</li>
            <li>Limited visibility into hiring pipelines for internal teams</li>
            <li>Growing need for internal AI-backed tools to speed up hiring</li>
          </ul>

          <p>
            By bringing AI capabilities in-house, XYZ Company ensures full data
            privacy, customization, and seamless scaling based on organizational needs.
          </p>
        </div>
      </div> */}

      {/* Vision */}
      {/* <div className="space-y-3">
        <h2 className="text-2xl font-semibold">Long-Term Vision</h2>

        <div className="card bg-base-100 shadow-sm p-6">
          <p>
            Selecta AI aims to become the central intelligence layer for recruitment
            within XYZ Company — a platform that continuously learns from hiring
            patterns, standardizes recruitment quality, and supports data-driven workforce decisions.
            It reflects XYZ Company’s commitment to digital transformation and internal innovation.
          </p>
        </div>
      </div> */}

      {/* Footer */}
      <div className="text-center text-sm text-gray-500 mt-8">
        © {new Date().getFullYear()} Selecta AI — Internal Recruitment Intelligence Platform, XYZ Company
      </div>
    </div>
  );
}
