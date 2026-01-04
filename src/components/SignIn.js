import React, { useState, useContext } from 'react';
import './SignUpStyle.css';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../App'

const SignIn = () => {
    const { data } = useContext(DataContext)
    const [state, setState] = useState(false);
    const [user, setUser] = useState({ email: "", password: "" });
    const [errorMsg, setErrorMsg] = useState("");
    const [isPasswordValid, setIsPasswordValid] = useState(false);

    const navigate = useNavigate();

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setUser({ ...user, [name]: value });
        if (name === 'password') {
            setIsPasswordValid(value.length >= 7);
        }
    };

    const handleButtonClicked = (e) => {
        e.preventDefault();
        if (state) {
            signInWithEmailAndPassword(auth, user.email, user.password)
                .then((res) => {
                    console.log(res);
                    if (data) {
                        navigate("/finalizeBurger")
                    } else {
                        navigate("/")
                    }
                })
                .catch((err) => {
                    const errorCode = err.code;
                    let errorMessage = "";
                    switch (errorCode) {
                        case "auth/invalid-email":
                            errorMessage = "Invalid email";
                            break;
                        case "auth/user-not-found":
                            errorMessage = "User not found";
                            break;
                        case "auth/wrong-password":
                            errorMessage = "Incorrect password";
                            break;
                        default:
                            errorMessage = "Unknown error occurred";
                            break;
                    }
                    setErrorMsg(errorMessage);
                });
        } else {
            createUserWithEmailAndPassword(auth, user.email, user.password)
                .then((res) => {
                    console.log(res);
                    navigate("/finalizeBurger")
                })
                .catch((err) => {
                    const errorCode = err.code;
                    let errorMessage = "";
                    switch (errorCode) {
                        case "auth/email-already-in-use":
                            errorMessage = "Email already exists";
                            break;
                        case "auth/invalid-email":
                            errorMessage = "Invalid email";
                            break;
                        default:
                            errorMessage = "Unknown error occurred";
                            break;
                    }
                    setErrorMsg(errorMessage);
                });
        }
    };

    return (
        <div className='Login text-center'>
            <div>
                <input className='field' type='email' name='email' placeholder='E-mail' value={user.email} onChange={handleInputChange} />
            </div>
            <br />
            <div>
                <input className='field' type='password' name='password' placeholder='Password' value={user.password} onChange={handleInputChange} />
            </div>
            <br />
            <div>
                {errorMsg ? <div style={{ color: "red" }}>{errorMsg}</div> : null}
            </div>
            <br />
            <div>
                <button className={`button1 ${isPasswordValid ? 'valid' : ''}`} type='button' onClick={handleButtonClicked} disabled={!isPasswordValid}>
                    {state ? 'Sign In' : 'Sign Up'}
                </button>
            </div>
            <br />
            <div>
                <button className='button2' type='button' onClick={() => setState(!state)}>
                    {state ? 'Switch to Sign Up' : 'Switch to Sign In'}
                </button>
            </div>
        </div>
    );
};

export default SignIn;
