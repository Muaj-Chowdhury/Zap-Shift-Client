import React from "react";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";

const AssignedDeliveries = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: parcels = [] , refetch } = useQuery({
    queryKey: ["parcels", user?.email, "driver_assigned"],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/parcels/rider?riderEmail=${user?.email}&deliveryStatus=driver_assigned`
      );
      console.log(res.data)
      return res.data;
    },
  });

  const handleStatusUpdate = (parcel , status)=>{
    const statusInfo = {
        deliveryStatus : status,
        riderId: parcel.riderId
    }

    let message = `Parcel status is updatec with ${status.split("_").join("")}`
    axiosSecure.patch(`/parcels/${parcel._id}/status`, statusInfo)
    .then(res =>{
        console.log(res.data)
        if(res.data.modifiedCount){
                        refetch()
                        Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: message,
                        showConfirmButton: false,
                        timer: 2500,
                    });
        }
    })

  }
  return (
    <div className="overflow-x-auto">
        <h2>Parcels pending pickup : {parcels.length}</h2>
      <table className="table table-zebra">
        {/* head */}
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Confirm</th>
            <th>Other Actions</th>
          </tr>
        </thead>
        <tbody>
          {parcels.map((parcel, index) => (
            <tr key={parcel._id}>
              <th>{index + 1}</th>
              <td>{parcel.parcelName}</td>
              <td>
                {
                    parcel.deliveryStatus === "driver_assigned" ?
                    <>
                    <button onClick={()=> handleStatusUpdate(parcel , "rider_arriving")} className="btn btn-primary text-black">Accept</button>
                <button className="btn btn-warning text-black ms-2">reject</button>
                    </> : <span>Delivery Accepted</span>
                }
              </td>
              <td>
                <button onClick={()=> handleStatusUpdate(parcel , 'parcel_picked_up')} className="btn btn-primary text-black">Marked as Picked up</button>
                <button onClick={()=> handleStatusUpdate(parcel , 'parcel_delivered')} className="btn btn-primary text-black ms-2">Marked as Delivered</button>
                </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AssignedDeliveries;
