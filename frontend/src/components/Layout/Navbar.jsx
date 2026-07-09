import { Link } from "react-router-dom";

export default function Navbar(){

    return(

        <nav className="navbar">

            <h2>🍃 Tea Data Collector</h2>

            <div>

                <Link to="/">Camera</Link>

                <Link to="/gallery">Gallery</Link>

            </div>

        </nav>

    );

}