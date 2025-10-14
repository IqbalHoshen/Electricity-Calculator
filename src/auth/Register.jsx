import { use } from "react";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const { createRegister } = use(AuthContext);

  const hendleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    createRegister(email, password)
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="container">
      <form
        onSubmit={hendleRegister}
        className="fieldset card-container border-base-300 rounded-box w-xl border p-4"
      >
        <h3 className="title-style">Register</h3>
        <label className="label text-black">Name</label>
        <input
          type="text"
          name="name"
          className="input w-full"
          placeholder="Name"
        />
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
        <button className="btn btn-neutral mt-4">Sign Up</button>
      </form>
    </div>
  );
};

export default Register;
