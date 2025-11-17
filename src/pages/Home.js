import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../images/logo.png';
import home from '../images/icons/home.png';
import logout from '../images/icons/logout.png';
import user from '../images/icons/user.png';
import edit from '../images/icons/edit.png';
import del from '../images/icons/delete.ico';

function Home() {
  // Static placeholders for links
  const STATIC_USER_EMAIL = 'static.user@example.com';
  const STATIC_USER_DETAILS = {
    email: STATIC_USER_EMAIL,
    firstName: 'Devops',
    lastName: 'Dynamo',
  };
  
  // Static data for the table
  const STATIC_ASSERTS = [
    { title: 'Laptop', asserts: 'Hardware', quantity: 5, price: 1200 },
    { title: 'Adobe Suite', asserts: 'Software License', quantity: 10, price: 50 },
    { title: 'Desk Chair', asserts: 'Furniture', quantity: 3, price: 350 },
  ];

  return (
    <div>
      {/* Navigation/Header Bar */}
      <div className='login'>
        <img className='logo' src={logo} alt='Logo' height={'70px'} width={'70px'} />
        <p className='title'>DIGITAL ASSEST MANAGEMENT SYSTEM</p>
        <Link to={`/Home/${STATIC_USER_EMAIL}`}>
          <img className='img1' src={home} alt='Home Icon' />
        </Link>
        <Link to={`/Profile/${STATIC_USER_EMAIL}/${STATIC_USER_DETAILS.firstName}/${STATIC_USER_DETAILS.lastName}`}>
          <img className='img2' src={user} alt='User Icon' />
        </Link>
        <Link to='/'>
          <img className='img3' src={logout} alt='Logout Icon' />
        </Link>
      </div>

      {/* Main Content Area */}
      <div className='mid'>
        <h1>Current assests</h1>
        
        {/* Add New Asserts Button */}
        <Link to={`/AddAsserts/${STATIC_USER_EMAIL}`}>
          <button id='addasset'>Add New Asserts</button>
        </Link>

        {/* Assets Table */}
        <div className='tablediv'>
          <table className='maintable'>
            <thead>
              <tr>
                <th>S.No</th>
                <th>Title</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total Price</th>
                <th>Operation</th>
              </tr>
            </thead>
            <tbody>
              {/* Loop through static data */}
              {STATIC_ASSERTS.map((ele, ind) => {
                const total = ele.quantity * ele.price;
                return (
                  <tr className='grey' key={ind}>
                    <td>{ind + 1}</td>
                    <td>{ele.title}</td>
                    <td>{ele.asserts}</td>
                    <td>{ele.quantity}</td>
                    <td>{ele.price}</td>
                    <td>{total}</td>
                    <td>
                      {/* Operation Icons */}
                      <img height={30} width={30} src={edit} alt='Edit Icon' style={{ cursor: 'pointer' }} />
                      <img height={30} width={30} src={del} alt='Delete Icon' style={{ cursor: 'pointer', marginLeft: '10px' }} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Generate Report Button */}
        <Link className='report' to={`/GenerateReport/${STATIC_USER_EMAIL}`}>
          <button>Generate Report</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;