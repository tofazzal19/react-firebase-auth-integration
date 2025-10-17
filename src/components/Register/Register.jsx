
// import { createUserWithEmailAndPassword } from 'firebase/auth';
import { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../contexts/AuthContext.jsx/AuthContext';
// import { auth } from '../../firebase/firebase.init';


const Register = () => {

  const {createUser} = use(AuthContext)
   

  const handleRegister = (event) => {
     event.preventDefualt();
     const email = event.target.email.value;
     const password = event.target.password.value;


      createUser(email, password)
      .then(resutl =>{
        console.log(resutl.user)
      })
      .catch(error => {
        console.log(error);
      })
  }
    // const handleRegister =(event) => {
    //     event.preventDefault();
    //     const name = event.target.name.value;
    //     const email = event.target.email.value;
    //     const password = event.target.password.value;
    //     console.log(name, email,password);
    //     createUserWithEmailAndPassword(auth, email, password)
    //     .then(result => {
    //         console.log(result);
    //     })
    //     .catch(error =>{
    //         console.log(error);
    //     } )
      
       
    // }
    return (
  
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
         <h1 className="text-3xl font-bold">Please Register!</h1>
       <form onSubmit={handleRegister}>
         <fieldset className="fieldset">
         {/* Name Field */}
          <label className="label">Name</label>
          <input type="name" name='name' className="input" placeholder="Name" />

          {/* Email Field */}
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          {/* Password Filed */}
          <label className="label">Password</label>
          <input type="password"  name='password' className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
       </form>
       <p>Already have an account? Please <Link  className='text-blue-500 hover:text-blue-800' to='/login'>Login</Link></p>
      </div>
    </div>

    );
};

export default Register;