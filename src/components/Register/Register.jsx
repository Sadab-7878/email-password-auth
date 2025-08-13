import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../../firebase.init";
import { toast, ToastContainer } from "react-toastify";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
  const [error, seterror] = useState("");

  const [success, setsuccess] = useState(false);

  const [showPassword, setshowPassword] = useState(false);

  const notify = () => toast.success("User Created Successfully!");
  const handleRegister = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;


    console.log(email, password, terms);

    seterror("");
    setsuccess(false);

    if(!terms){
      seterror('Please accept our terms and conditions');
      return;
    }

    if (password.length < 6) {
      seterror("Password should be at least 6 characters long");
      return;
    }

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;

    if (!passwordRegex.test(password)) {
      seterror(
        "Password should contain at least one uppercase letter, one lowercase letter, one number, and one special character"
      );
      return;
    }

    // create user with email and password

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        setsuccess(true);
        notify();
      })
      .catch((error) => {
        console.log(error.message);
        seterror(error.message);
        setsuccess(false);
      });
  };
  return (
    <div>
      <h2 className="text-4xl my-8 text-center">Register</h2>

      <form
        onSubmit={handleRegister}
        className="flex flex-col justify-center items-center"
      >
        <label className="input input-bordered flex items-center gap-2 my-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="h-4 w-4 opacity-70"
          >
            <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
            <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
          </svg>
          <input
            type="email"
            name="email"
            className="grow"
            placeholder="Email"
          />
        </label>

        <label className="input input-bordered flex items-center gap-2 my-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="h-4 w-4 opacity-70"
          >
            <path
              fillRule="evenodd"
              d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
              clipRule="evenodd"
            />
          </svg>
          <input
            type={showPassword ? "text" : "password"}
            className="grow"
            placeholder="Password"
            name="password"
          />

          <button
            type="button"
            onClick={() => setshowPassword(!showPassword)}
            className="btn btn-xs"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </label>

        <div className="form-control my-4">
          <label className="label cursor-pointer">
            <span className="label-text">Remember me</span>
            <input type="checkbox" defaultChecked className="checkbox" name="terms"/>
          </label>
        </div>

        <button className="btn btn-primary mb-4 mt-2">Register</button>
      </form>

      {error && <p className="text-red-600">{error}</p>}


      <p>Already have an account? <Link to="/login">Login</Link></p>

      <ToastContainer />
    </div>
  );
};

export default Register;
