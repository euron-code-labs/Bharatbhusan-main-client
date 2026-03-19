import UploadForm from "./UploadForm";

export default function UploadPage() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-gray-800">
        Upload Patient Assessment
      </h1>
      <p className="mb-8 text-sm text-gray-500">
        Transform comprehensive patient documents into structured clinical
        summaries using specialized AI agents.
      </p>
      <UploadForm />
    </div>
  );
}
