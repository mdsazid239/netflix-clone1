function Register() {

  return (

    <div className="flex justify-center items-center h-screen bg-black">

      <form className="bg-gray-900 text-white p-8 w-80 rounded">

        <h1 className="text-2xl mb-4">Sign Up</h1>

        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 mb-3 bg-gray-800"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-3 bg-gray-800"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-3 bg-gray-800"
        />

        <button className="bg-red-600 w-full py-2">
          Register
        </button>

      </form>

    </div>

  );

}

export default Register;