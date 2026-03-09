function Login() {

  return (

    <div className="flex justify-center items-center h-screen bg-black">

      <form className="bg-gray-900 text-white p-8 w-80 rounded">

        <h1 className="text-2xl mb-4">Login</h1>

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
          Login
        </button>

      </form>

    </div>

  );

}

export default Login;