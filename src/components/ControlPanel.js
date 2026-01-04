import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import { DataContext } from '../App';

const ControlPanel = (props) => {
    const navigate = useNavigate();
    const { setData } = useContext(DataContext)
    const [isSignedIn, setIsSignedIn] = useState(false);

    const controls = [
        { label: "Salad", type: "salad", price: 0.5 },
        { label: "Bacon", type: "bacon", price: 0.7 },
        { label: "Cheese", type: "cheese", price: 0.4 },
        { label: "Meat", type: "meat", price: 1.3 },
    ];

    useEffect(() => {
        const listenAuth = onAuthStateChanged(auth, (user) => {
            if (user) {
                setIsSignedIn(user)
            } else {
                setIsSignedIn(null)
            }
        })
        return () => {
            listenAuth()
        }
    }, [])

    const prices = {};
    for (const control of controls) {
        prices[control.type] = control.price;
    }

    let totalPrice = 4;
    for (const key in props.ingredients) {
        totalPrice += prices[key] * props.ingredients[key];
    }

    const handleSignInClick = () => {
        setData(props.generateIngredientElements());
        const ingredientsData = {};
        for (const key in props.ingredients) {
            ingredientsData[key] = props.ingredients[key];
        }
        const totalPriceData = totalPrice.toFixed(2);
        const timestamp = new Date().getTime();
        const orderData = {
            ingredients: ingredientsData,
            totalPrice: totalPriceData,
            timestamp: timestamp,
        };
        const orders = JSON.parse(localStorage.getItem("orders")) || [];
        orders.push(orderData);
        localStorage.setItem("orders", JSON.stringify(orders));
    }

    const handleOrderClick = () => {
        setData(props.generateIngredientElements());
        const ingredientsData = {};
        for (const key in props.ingredients) {
            ingredientsData[key] = props.ingredients[key];
        }
        const totalPriceData = totalPrice.toFixed(2);
        const timestamp = new Date().getTime();
        const orderData = {
            ingredients: ingredientsData,
            totalPrice: totalPriceData,
            timestamp: timestamp,
        };
        const orders = JSON.parse(localStorage.getItem("orders")) || [];
        orders.push(orderData);
        localStorage.setItem("orders", JSON.stringify(orders));
    };


    const handleContinueClick = () => {
        if (isSignedIn) {
            navigate("/finalizeBurger")
        }
        else {
            navigate("/signIn")
        }
    }

    return (
        <div className="card" style={{ backgroundColor: "#cf8f2e" }}>
            <div className="card-body text-center">
                <p>
                    Current Price: $ <b>{totalPrice.toFixed(2)}</b>
                </p>
                {controls.map(({ label, type }) => (
                    <div className="mb-3 d-flex justify-content-center" key={label}>
                        <div className="w-25"><b>{label}</b></div>
                        <div className="">
                            <button className="btn btn-secondary btn-sm mx-1" type="button" onClick={() => props.removeIngredient(type)} disabled={props.ingredients[type] === 0}>Less</button>
                        </div>
                        <div>
                            <button className="btn btn-secondary btn-sm mx-1" type="button" onClick={() => props.addIngredient(type)}>More</button>
                        </div>
                    </div>
                ))}
                {isSignedIn ? (
                    <button
                        type='button'
                        className="btn btn-dark btn-lg text-center"
                        onClick={handleOrderClick}
                        disabled={totalPrice === 4}
                        data-bs-target="#exampleModal" data-bs-toggle="modal"
                    >
                        Order Now
                    </button>
                ) : (
                    <button
                        className="btn btn-dark btn-lg text-center"
                        onClick={handleSignInClick}
                        disabled={totalPrice === 4}
                        data-bs-target="#exampleModal" data-bs-toggle="modal"
                    >
                        Order Now
                    </button>
                )}
            </div>
            <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalLabel"><b>Order Summary</b></h5>
                        </div>
                        <div className='modal-body'>
                            <p>A delicious burger with the following ingredients:</p>
                            <ul>
                                {Object.entries(props.ingredients).map(([label, value]) => (
                                    <li key={label}>{label}: {value}</li>
                                ))}
                            </ul>
                            <p>$ {totalPrice.toFixed(2)}</p>
                            <p>Continue to checkout ?</p>
                        </div>
                        <div className="modal-footer justify-content-md-center">
                            <button type="button" className="btn btn-secondary mx-3" data-bs-dismiss="modal">Cancel</button>
                            <button type="button" className="btn btn-success" onClick={handleContinueClick} data-bs-dismiss="modal">Continue</button>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default ControlPanel;
