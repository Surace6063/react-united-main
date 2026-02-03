import './Form.css'

const Form = () => {
  return (
    <div className='form-card'>
        <form className='login-form'>
           <div>
              <label htmlFor="username">Username</label>
              <input type="text" id='username' placeholder='Enter username' />
           </div>

           <div>
              <label htmlFor="email">Email</label>
              <input type="email" id='email' placeholder='Enter email' />
           </div>

           <div>
              <label htmlFor="password">Password</label>
              <input type="password" id='password' placeholder='Enter password' />
           </div>

           <button className='login-btn'>Login</button>
        </form>
    </div>
  )
}
export default Form