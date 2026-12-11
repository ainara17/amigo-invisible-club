import { Link } from "react-router-dom"

function Footer() {

    return (
        <footer>
            <div>
                <Link to="/">
                    Amigo Invisible Club
                </Link>

                <p>One draw, one secret, one surprise.</p>

                <p>
                    Make Christmas gifting easier, more fun
                    and a little more magical.
                </p>
            </div>

            <nav>
                <h4>Quick links</h4>

                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/draw">Organize a draw</Link>
                    </li>
                    <li>
                        <Link to="/results">Results</Link>
                    </li>
                    <li>
                        <Link to="/products">Gift ideas</Link>
                    </li>
                </ul>
            </nav>

            <div>
                <h4>About the project</h4>

                <p>
                    A Christmas project built with React
                    to bring people together through gifting.
                </p>

                <p>Designed and developed by Ainara Uranga.</p>
            </div>

            <div>
                <p>
                    © {new Date().getFullYear()} Amigo Invisible Club.
                </p>
                <p>Made with love and Christmas spirit.</p>
            </div>
        </footer>

    )

}

export default Footer