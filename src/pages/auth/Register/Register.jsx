import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import axios from "axios";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const Register = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    console.log(location)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { createUser, updateUser } = useAuth();

  const handleRegistration = (data) => {
    createUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);

        console.log(data.photo[0]);

        const ProfileImg = data.photo[0];

        const formData = new FormData();
        formData.append("image", ProfileImg);

        const image_API_URl = `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_image_host_key
        }`;

        axios.post(image_API_URl, formData).then((res) => {
          const photoURL = res.data.data.url ;

        //   create user in the database
            const userInfo = {
                email: data.email,
                displayName: data.name,
                photoURL: photoURL
            }

            axiosSecure.post("/users",userInfo)
            .then(res =>{
                if(res.data.insertedId){
                    console.log("user has been created")
                }
            })

          // update user profile

          const userProfile = {
            displayName: data.name,
            photoURL: res.data.data.url,
          };

          updateUser(userProfile)
            .then(() => {
              console.log(" user profile updated");
              navigate(location.state || "/")
            })
            .catch((error) => {
              console.log(error);
            });
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <h3 className="text-3xl text-center font-bold">Welcome to Zap-Shift</h3>
      <p className="text-center">Please Register</p>
      <form className="card-body" onSubmit={handleSubmit(handleRegistration)}>
        <fieldset className="fieldset">
          {/* Name Field */}
          <label className="label">Name</label>
          <input
            type="text"
            className="input"
            placeholder="Name"
            {...register("name", { required: true })}
          />
          {errors.name?.type === "required" && (
            <p className="text-red-500">Name is required</p>
          )}
          {/* Photo image Field */}
          <label className="label">Photo</label>
          <input
            type="file"
            className="file-input"
            placeholder="Your Photo"
            {...register("photo", { required: true })}
          />
          {errors.photo?.type === "required" && (
            <p className="text-red-500">Photo is required</p>
          )}
          {/* Email Field */}
          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="Email"
            {...register("email", { required: true })}
          />
          {errors.email?.type === "required" && (
            <p className="text-red-500">Email is required</p>
          )}
          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            placeholder="Password"
            {...register("password", {
              required: true,
              minLength: 6,
              pattern:
                /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
            })}
          />
          {errors.password?.type === "required" && (
            <p className="text-red-500">Password is required</p>
          )}
          {errors.password?.type === "minLength" && (
            <p className="text-red-500">Password must be six character</p>
          )}
          {errors.password?.type === "pattern" && (
            <p className="text-red-500">
              Password must have at least one uppercase , at least one lowercase
              , at least one number and at least one special character
            </p>
          )}
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
        {/* Register Link */}
        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link
            state={location.state}
            className="text-blue-400 font-semibold hover:underline"
            to="/login"
          >
            Login
          </Link>
        </p>
      </form>
      <div className="card-body">
        <SocialLogin></SocialLogin>
      </div>
    </div>
  );
};

export default Register;
