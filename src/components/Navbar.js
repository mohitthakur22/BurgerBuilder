import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

function Navbar() {
    const [authenticatedUser, setAuthenticatedUser] = useState("")

    useEffect(() => {
        const listenAuth = onAuthStateChanged(auth, (user) => {
            if (user) {
                setAuthenticatedUser(user)
            } else {
                setAuthenticatedUser(null)
            }
        })
        return () => {
            listenAuth()
        }
    }, [])

    const userSignOut = () => {
        signOut(auth)
            .then(() => {
                console.log("user signed out");
                window.location.reload();
            })
            .catch((error) => console.log(error));
    };

    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-light" style={{ backgroundColor: "#703b09", height: "56px" }}>
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">
                        <img src="\My logo.png" alt="My Logo" width="30" height="24" style={{
                            backgroundColor: "#fff", width: "57.5px",
                            height: "36.8px", padding: "4px"
                        }} />
                    </Link>
                    <button className="navbar-toggler" style={{ backgroundColor: "white" }} type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
                        <div className="offcanvas-header">
                            <h5 id="offcanvasRightLabel">
                                <img src="\My logo.png" alt="My Logo" width="30" height="24" style={{
                                    backgroundColor: "#fff", width: "99.14px",
                                    height: "63.95px", padding: "4px"
                                }} />
                            </h5>
                            <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                        </div>
                        <div className="offcanvas-body">
                            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <Link className="nav-link" aria-current="page" data-bs-dismiss="offcanvas" to="/"><b>Burger Builder</b></Link>
                                </li>
                                {authenticatedUser === null ?
                                    <li className="nav-item">
                                        <Link className="nav-link" aria-current="page" data-bs-dismiss="offcanvas" to="/signIn"><b>Sign In</b></Link>
                                    </li> :
                                    <>
                                        <li className="nav-item">
                                            <Link className="nav-link" aria-current="page" data-bs-dismiss="offcanvas" to="/orders"><b>Orders</b></Link>
                                        </li>
                                        <li className="nav-item">
                                            <Link className="nav-link" onClick={userSignOut} aria-current="page" data-bs-dismiss="offcanvas" to="/"><b>Log Out</b></Link>
                                        </li>
                                    </>
                                }
                            </ul>
                        </div>
                    </div>
                    <div className="collapse navbar-collapse text-white" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active text-white" aria-current="page" to="/">Burger Builder</Link>
                            </li>
                            {authenticatedUser === null ?
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/signIn">Sign In</Link>
                                </li> :
                                <>
                                    <li className="nav-item">
                                        <Link className="nav-link text-white" to="/orders">Orders</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link text-white" onClick={userSignOut} to="/">Log Out</Link>
                                    </li>
                                </>
                            }
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
