import React from 'react'

function LoadingSpinner() {
    return (
        <div className='container my-3 text-center'>
            <div className="spinner-border" role="status">
                <span className="visually-hidden"></span>
            </div>
        </div>
    )
}

export default LoadingSpinner;