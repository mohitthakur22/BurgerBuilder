import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../App';
import { useFormik } from 'formik';
import { checkoutSchema } from './CheckoutSchema';

const initialValues = {
  name: "",
  street: "",
  postalCode: "",
  country: "",
  email: "",
  deliveryMethod: "cheapest",
}

function FinalizeBurger() {
  const navigate = useNavigate();
  const { data } = useContext(DataContext)

  const { values, errors, handleBlur, handleChange, handleSubmit, touched } = useFormik({
    validationSchema: checkoutSchema,
    initialValues: initialValues,
    onSubmit: (values) => {
      console.log(values)
      navigate("/")
    }
  })
  console.log(errors)

  const [userData, setUserData] = useState(false)

  const handleCancel = () => {
    navigate("/")
  }

  const handleUserData = () => {
    setUserData(true)
  }

  return (
    <div className='container my-3 text-center'>
      <h1>We hope it tastes great !</h1>
      <div>
        <div className="box my-4">
          <div className="bread-top">
            <div className="seeds"></div>
            <div className="seeds2"></div>
          </div>
          {data}
          <div className="bread-bottom"></div>
        </div>
      </div>
      <button className="btn btn-danger mx-3 my-3" onClick={handleCancel}>Cancel</button>
      <button className="btn btn-success" onClick={handleUserData}>Continue</button>
      {userData && (
        <form onSubmit={handleSubmit}>
          <div className='container card my-3' style={{ width: "25rem" }}>
            <h4 className='my-3'>Enter your contact data:</h4>
            <div className="form-floating mb-3 my-3" >
              <input type="text" className="form-control" id="name" name="name" placeholder="Your Name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur} />
              {errors.name && touched.name ? <p style={{ color: "red" }} className='form-error' my-3> {errors.name}</p> : null}
              <label htmlFor="name">Your Name</label>
            </div>
            <div className="form-floating mb-3 my-3">
              <input type="text" className="form-control" id="street" name="street" placeholder="Street" value={values.street}
                onChange={handleChange}
                onBlur={handleBlur} />
              <label htmlFor="street">Street</label>
              {errors.street && touched.street ? <p style={{ color: "red" }} className='form-error'> {errors.street}</p> : null}
            </div>
            <div className="form-floating mb-3 my-3" >
              <input type="text" className="form-control" id="postalCode" name="postalCode" placeholder="Postal Code" value={values.postalCode}
                onChange={handleChange}
                onBlur={handleBlur} />
              <label htmlFor="floatingInput">Postal Code</label>
              {errors.postalCode && touched.postalCode ? <p style={{ color: "red" }} className='form-error'> {errors.postalCode}</p> : null}
            </div>
            <div className="form-floating mb-3 my-3" >
              <input type="text" className="form-control" id="country" name="country" placeholder="Country" value={values.country}
                onChange={handleChange}
                onBlur={handleBlur} />
              <label htmlFor="floatingInput">Country</label>
              {errors.country && touched.country ? <p style={{ color: "red" }} className='form-error'> {errors.country}</p> : null}
            </div>
            <div className="form-floating mb-3 my-3" >
              <input type="email" className="form-control" id="email" name="email" placeholder="name@example.com" value={values.email}
                onChange={handleChange}
                onBlur={handleBlur} />
              <label htmlFor="floatingInput">E-mail</label>
              {errors.email && touched.email ? <p style={{ color: "red" }} className='form-error'> {errors.email}</p> : null}
            </div>
            <div className="form-floating mb-3 my-3">
              <select className="form-select" defaultValue="0" id="floatingSelect" name='deliveryMethod' aria-label="Floating label select example" onChange={handleChange}>
                <option value="cheapest">Cheapest</option>
                <option value="fastest">Fastest</option>
              </select>
            </div>
            <div className='text-center'>
              <button type="submit" className={`btn btn-success my-3 btn-sm text-center`} style={{ height: "3rem", width: "10rem" }}>Complete Order</button>
            </div>
          </div>
        </form>
      )}
    </div>
  )
}

export default FinalizeBurger