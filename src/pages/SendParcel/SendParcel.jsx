import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const SendParcel = () => {
  const navigate = useNavigate();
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
  const senderRegion = useWatch({ control, name: "senderRegion" });
  const receiverRegion = useWatch({ control, name: "receiverRegion" });

  const districtByRegions = (region) => {
    const regionDistrict = serviceCenters.filter((c) => c.region === region);
    const districts = regionDistrict.map((d) => d.district);
    return districts;
  };

  const handleSendParcel = (data) => {
    console.log(data);
    const sameDistrict = data.senderDistrict == data.receiverDistrict;
    const isDocument = data.parcelType === "document";
    const parcelWeight = parseFloat(data.parcelWeight);

    let cost = 0;
    if (isDocument) {
      cost = sameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = sameDistrict ? 110 : 150;
      } else {
        const extraWeight = parcelWeight - 3;
        const extraCost = extraWeight * 40;
        cost = sameDistrict ? 110 + extraCost : 150 + extraCost + 40;
      }
    }
    console.log("cost", cost);

    data.cost = cost;

    Swal.fire({
      title: "Agree with the cost?",
      text: `You will be charged ${cost} taka !`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "I agree!",
    }).then((result) => {
      if (result.isConfirmed) {
        // save the parcel info in the database
        axiosSecure.post("/parcels", data).then((res) => {
          console.log("after saving parcel", res.data);
          if (res.data.insertedId) {
            // navigate("/dashboard/my-parcels");
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Parcel has been created , please pay",
              showConfirmButton: false,
              timer: 2500,
            });
          }
        });
      }
    });
  };
  return (
    <div>
      <h2 className="text-5xl font-bold">Send A Parcel</h2>
      <form
        onSubmit={handleSubmit(handleSendParcel)}
        className="mt-12 p-4 text-black"
      >
        {/* document */}
        <div>
          <label className="label mr-4">
            <input
              type="radio"
              {...register("parcelType")}
              value="document"
              defaultChecked
              className="radio text-gray-700 border-4 checked:border checked:bg-green-600  checked:text-white "
            />
            Document
          </label>
          <label className="label">
            <input
              type="radio"
              {...register("parcelType")}
              value="non-document"
              className="radio text-gray-700 border-4 checked:border checked:bg-green-600  checked:text-white "
            />
            Non-Document
          </label>
        </div>

        {/* parcel info: name , weight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 ">
          <fieldset className="fieldset">
            <label className="label">Parcel Name</label>
            <input
              type="text"
              className="input w-full"
              {...register("parcelName")}
              placeholder="Parcel Name"
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label">Parcel Weight(kg)</label>
            <input
              type="number"
              className="input w-full"
              {...register("parcelWeight")}
              placeholder="Parcel Weight"
            />
          </fieldset>
        </div>

        {/* two column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* sender info  */}
          <div>
            {/* Sender Name */}
            <fieldset className="fieldset">
              <h4 className="text-2xl font-semibold">Sender Details</h4>
              <label className="label">Sender Name</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={user.displayName}
                {...register("senderName")}
                placeholder="Sender Name"
              />
              {/*Sender Email  */}
              <label className="label">Sender Email</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={user.email}
                {...register("senderEmail")}
                placeholder="Sender Email"
              />
              {/* Sender Region */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Sender Regions</legend>
                <select
                  {...register("senderRegion")}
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
              {/* Sender Districts */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Sender District</legend>
                <select
                  {...register("senderDistrict")}
                  defaultValue="Pick a district"
                  className="select"
                >
                  <option disabled={true}>Pick a district</option>
                  {districtByRegions(senderRegion).map((r, index) => (
                    <option key={index} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </fieldset>

              {/* Sender Address */}

              <label className="label mt-4">Sender Address</label>
              <input
                type="text"
                defaultValue={"somewhere"}
                className="input w-full "
                {...register("senderAddress")}
                placeholder="Sender Address"
              />
            </fieldset>
          </div>

          {/* receiver info */}
          <div>
            {/* Receiver Name */}
            <fieldset className="fieldset">
              <h4 className="text-2xl font-semibold">Receiver Details</h4>
              <label className="label">Receiver Name</label>
              <input
                type="text"
                defaultValue={"bablu"}
                className="input w-full"
                {...register("receiverName")}
                placeholder="Receiver Name"
              />
              {/* Email */}
              <label className="label">Receiver Email</label>
              <input
                type="text"
                defaultValue={"bablu@gmail.com"}
                className="input w-full"
                {...register("receiverEmail")}
                placeholder="Receiver Email"
              />
              {/* receiver Region */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Receiver Regions</legend>
                <select
                  {...register("receiverRegion")}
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
              {/* receiver Districts */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Receiver District</legend>
                <select
                  {...register("receiverDistrict")}
                  defaultValue="Pick a district"
                  className="select"
                >
                  <option disabled={true}>Pick a district</option>
                  {districtByRegions(receiverRegion).map((r, index) => (
                    <option key={index} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </fieldset>

              {/* Receiver Address */}

              <label className="label mt-4">Receiver Address</label>
              <input
                type="text"
                className="input w-full "
                defaultValue={"somewhere"}
                {...register("receiverAddress")}
                placeholder="Receiver Address"
              />
            </fieldset>
          </div>
        </div>
        <input
          type="submit"
          value="Send Parcel "
          className="btn btn-primary text-black mt-5"
        />
      </form>
    </div>
  );
};

export default SendParcel;
