import React from "react";
import { useForm, useWatch } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const Rider = () => {
  const {
    register,
    // formState: { errors },
    control,
    handleSubmit,
  } = useForm();

  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const serviceCenters = useLoaderData();
  const duplicateRegions = serviceCenters.map((c) => c.region);
  const regions = [...new Set(duplicateRegions)];
  const region = useWatch({ control, name: "region" });

  const districtByRegions = (region) => {
    const regionDistrict = serviceCenters.filter((c) => c.region === region);
    const districts = regionDistrict.map((d) => d.district);
    return districts;
  };

  const handleRiderApplication = (data) => {
    console.log(data);
    axiosSecure.post("/riders", data)
    .then((res) => {
        // console.log(res.data)
      if (res.data.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title:
            "Your application has been submitted , we will reach out to you soon",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    });
  };
  return (
    <div>
      <h2 className="text-4xl text-primary">Be a Rider</h2>
      <form
        onSubmit={handleSubmit(handleRiderApplication)}
        className="mt-12 p-4 text-black"
      >
        {/* two column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Rider info  */}
          <div>
            {/*  Name */}
            <fieldset className="fieldset">
              <h4 className="text-2xl font-semibold">Rider Details</h4>
              <label className="label">Rider Name</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={user.displayName}
                {...register("name")}
                placeholder="Rider Name"
              />
              {/*Rider Email  */}
              <label className="label">Rider Email</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={user.email}
                {...register("email")}
                placeholder="Rider Email"
              />
              {/* Rider Region */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Regions</legend>
                <select
                  {...register("region")}
                  defaultValue="Pick a region"
                  className="select"
                >
                  <option disabled={true}>Pick a region</option>
                  {regions.map((r, index) => (
                    <option key={index} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </fieldset>
              {/* Rider District */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">District</legend>
                <select
                  {...register("district")}
                  defaultValue="Pick a district"
                  className="select"
                >
                  <option disabled={true}>Pick a district</option>
                  {districtByRegions(region).map((r, index) => (
                    <option key={index} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </fieldset>

              {/* Rider Address */}

              <label className="label mt-4">Your Address</label>
              <input
                type="text"
                defaultValue={"somewhere"}
                className="input w-full "
                {...register("address")}
                placeholder="Rider Address"
              />
            </fieldset>
          </div>

          {/* receiver info */}
          <div>
            {/* Driving License */}
            <fieldset className="fieldset">
              <h4 className="text-2xl font-semibold">More Details</h4>
              <label className="label">Driving License</label>
              <input
                type="text"
                defaultValue={""}
                className="input w-full"
                {...register("license")}
                placeholder="Driving License"
              />
              {/* NID */}
              <label className="label">NID</label>
              <input
                type="text"
                defaultValue={"Jiad@gmail.com"}
                className="input w-full"
                {...register("nid")}
                placeholder="NID"
              />

              {/* Bike Information */}

              <label className="label mt-4">Bike Information</label>
              <input
                type="text"
                className="input w-full "
                defaultValue={""}
                {...register("bike")}
                placeholder="Bike Information"
              />
            </fieldset>
          </div>
        </div>
        <input
          type="submit"
          value="Apply as a Rider"
          className="btn btn-primary text-black mt-5"
        />
      </form>
    </div>
  );
};

export default Rider;
