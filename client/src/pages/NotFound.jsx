import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";

function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-icon"><FileQuestion size={38} /></div>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="back-home">Back to Dashboard</Link>
    </main>
  );
}

export default NotFound;