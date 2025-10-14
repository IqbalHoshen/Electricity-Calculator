import { use } from "react";
import "../style/stylesheet.css";
import { AuthContext } from "../context/AuthContext";
const Login = () => {
  const { signInWithGoogle } = use(AuthContext);

  //sign in with Google
  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // sign in with email and password
  const hendleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
  };

  return (
    <div className="container">
      <form
        onSubmit={hendleLogin}
        className="fieldset card-container border-base-300 rounded-box w-xl border p-4"
      >
        <h3 className="title-style">Login</h3>
        <label className="label text-black">Email</label>
        <input
          type="email"
          name="email"
          className="input w-full"
          placeholder="Email"
        />

        <label className="label text-black">Password</label>
        <input
          type="password"
          name="password"
          className="input w-full"
          placeholder="Password"
        />
        <button className="btn btn-neutral mt-4 mb-4">Login</button>
        <button
          onClick={handleGoogleSignIn}
          className="btn bg-cyan-200 text-black border-[#e5e5e5]"
        >
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Login with Google
        </button>
      </form>
    </div>
  );
};

export default Login;
