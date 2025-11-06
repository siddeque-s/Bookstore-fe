import React from 'react'

const Footer = () => {
  return (
    <div>
      <div className='grid grid-cols-3 bg-violet-950 text-white'>
        <div>
          <h1>About Us</h1>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Asperiores quam veritatis vero dicta excepturi ex quae sequi temporibus iste expedita corrupti inventore perspiciatis aperiam obcaecati, recusandae doloribus molestias at dolorum!</p>
        </div>
        <div>
          <h2>NEWSLETTER</h2>
          <h3>Stay updated with our latest trends</h3>

          <input placeholder='E-Mail' type="text" />
        </div>
        <div>
          <h3>Follow us</h3>
        </div>
      </div>
    </div>
  )
}

export default Footer