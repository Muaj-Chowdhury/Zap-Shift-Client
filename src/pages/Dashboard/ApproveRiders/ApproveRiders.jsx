import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { FaCheck } from "react-icons/fa6";
import { IoPersonRemove } from "react-icons/io5";
import { FaRegTrashAlt } from "react-icons/fa";
import Swal from "sweetalert2";


const ApproveRiders = () => {
  const axiosSecure = useAxiosSecure();
  const { refetch, data: riders = [] } = useQuery({
    queryKey: ["riders", "pending"],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders/");
      return res.data;
    },
  });


  const handleRiderStatus = (rider, status) => {
    const updateInfo = {
      email: rider.email,
      status: status
    };
    axiosSecure.patch(`/riders/${rider._id}`, updateInfo)
    .then((res) => {
      if(res.data.modifiedCount){
        refetch();
            Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Status has been Updated ",
            showConfirmButton: false,
            timer: 2500,
        });
      }
    });
  };

  const handleApproval = (rider) => {
    handleRiderStatus(rider, "approved");
  };
  const handleRejection = (rider) => {
    handleRiderStatus(rider, "rejected");
  };

  return (
    <div>
      <h2 className="text-5xl">Riders Pending Approval:{riders.length}</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Email</th>
              <th>District</th>
              <th>Application Status</th>
              <th>Work Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {riders.map((rider, index) => (
              <tr key={rider._id}>
                <th>{index + 1}</th>
                <td>{rider.name}</td>
                <td>{rider.email}</td>
                <td>{rider.district}</td>
                <td
                  className={`${
                    rider.status === "approved"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {rider.status}
                </td>
                <td>{rider.workStatus}</td>
                <td>
                  <button
                    onClick={() => handleApproval(rider)}
                    className="btn "
                  >
                    <FaCheck />
                  </button>
                  <button onClick={() => handleRejection(rider)} className="btn ">
                    <IoPersonRemove />
                  </button>
                  <button className="btn ">
                    <FaRegTrashAlt />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApproveRiders;
