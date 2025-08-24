import React from 'react'



const accNumber = (num) =>{
   let display = "";
    for (let i = 0; i < 10; i++) {
      display += Math.floor(Math.random() * 10); // adds random digit 0-9
    }
  console.log(display);
  document.getElementById('result').innerHTML = display
}

const App = () => {
  return (
    <>
      <div id='body' className='shadow-lg text-center mx-auto mt-5 col-11 col-sm-10 col-md-8 col-lg-6'>
        <h1 className='mt-3 px-5 '>Account Number Generator</h1>
        <button className='btn btn-dark mx-auto mt-5'onClick={accNumber} >Click Here To Get Your Account Number</button>
        <p className='fw-bolder fs-3 mt-3 pb-5 '>Your account number is: <span className=' fst-italic' id='result'></span></p>
      </div>
    </>
  )
}

export default App