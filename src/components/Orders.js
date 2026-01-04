import React from 'react'

const Orders = () => {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    return (
        <div>
            {orders.map((order) => (
                <div className='container card my-3'>
                    <div>
                        <h5 className='my-3'>Ingredients: </h5>
                        <div className="ingredient-box" style={{ display: "flex", flexWrap: "wrap" }}>
                            <p className='ingredient' style={{
                                backgroundColor: "#ccc",
                                padding: "4px 8px",
                                borderRadius: "4px",
                                marginRight: "8px",
                                marginBottom: "8px"
                            }}>Salad {`(${order.ingredients.salad})`}</p>
                            <p className='ingredient' style={{
                                backgroundColor: "#ccc",
                                padding: "4px 8px",
                                borderRadius: "4px",
                                marginRight: "8px",
                                marginBottom: "8px"
                            }}>Bacon {`(${order.ingredients.bacon})`}</p>
                            <p className='ingredient' style={{
                                backgroundColor: "#ccc",
                                padding: "4px 8px",
                                borderRadius: "4px",
                                marginRight: "8px",
                                marginBottom: "8px"
                            }}>Cheese {`(${order.ingredients.cheese})`}</p>
                            <p className='ingredient' style={{
                                backgroundColor: "#ccc",
                                padding: "4px 8px",
                                borderRadius: "4px",
                                marginRight: "8px",
                                marginBottom: "8px"
                            }}>Meat {`(${order.ingredients.meat})`}</p>
                        </div>
                        <h5 className="my-3">Price: <b>USD {order.totalPrice}</b></h5>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Orders
