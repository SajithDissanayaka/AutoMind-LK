import { Link } from "react-router";

function NotFound() {

    return (
        <main style={{
            padding: "60px",
            textAlign: "center"
        }}>

            <h1>404</h1>

            <h2>Page Not Found</h2>

            <p>The requested page does not exist.</p>

            <Link to="/">Return to Home</Link>

        </main>
    );
}

export default NotFound;