import { LoaderCircle } from "lucide-react";

function LoadingState() {
  return (
    <div className="loading-state">
      <LoaderCircle className="loading-spinner" size={30} />
      <p>Loading company records...</p>
    </div>
  );
}

export default LoadingState;