import React, {useState} from 'react'

const Register = () => {
  const [fullname, setFullname] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const onSubmitHandler = async (e) => {  
    e.preventDefault()
    if (password !== confirmPassword) {
      setError("Passwords don't match")
      return
    }
    try {
      const response = await api.post('/register', {
         fullname, email, phone, password
      })
      // console.log(response);

      if (!response.ok) {
        setError('Failed to register')
        return
      }

      const data = await response.json()
      // console.log(data)
      setSuccess('Registration successful!')
      setError('')
    } catch (error) {
      console.error(error)
      setError('An error occurred during registration')
    }

  }

  return (
    <div className='flex justify-center items-center h-screen bg-linear-to-r from-gray-500 to-gray-300'>
      <div className='flex flex-col border p-10 rounded-2xl justify-around min-h-140 min-w-100 shadow-2xl bg-white/10 border-white/20'>
        <h1 className='text-4xl font-bold'>Register</h1>
        <div className='flex flex-col'>
          <label htmlFor="fullname" >Fullname: </label>
          <input type="text" placeholder='Fullname' id='fullname' className='border rounded p-2' value={fullname} onChange={(e) => setFullname(e.target.value)} />
        </div>
        <div className='flex flex-col'>
          <label htmlFor="email">Email: </label>
          <input type="email" id='email' placeholder='example@email.com' className='border rounded p-2' value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className='flex flex-col'>
          <label htmlFor="phone">Phone:</label>
          <input type="text" id='phone' placeholder='Phone' className='border rounded p-2' value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div className='flex flex-col'>
          <label htmlFor="password">Password:</label>
          <input type="password" id='password' className='border rounded p-2' value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className='flex flex-col'>
          <label htmlFor="confirm-password">Confirm Password: </label>
          <input type="password" id='confirm-password' className='border rounded p-2' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </div>
        {error && (
          <p className="font-black font-serif flex justify-center rounded outline-0 text-sm mt-2">
            {error}
          </p>
        )}
        {success && (
          <p className="font-black font-serif flex justify-center rounded outline-0 text-sm mt-2">
            {success}
          </p>
        )}
        <button className='bg-black text-white p-2 rounded hover:bg-white/20 ' onClick={onSubmitHandler}>Register</button>
      </div>
    </div>
  )
}

export default Register