import React from 'react';
import { BiSolidQuoteAltLeft } from "react-icons/bi";

const ReviewCard = ({review}) => {
    const {userName ,review: testimonial,user_photoURL } = review
    return (
        <div className="card bg-base-100 shadow-md rounded-xl p-6 max-w-md">
      {/* Quote Icon */}
      <BiSolidQuoteAltLeft className="text-4xl text-[#A7D8D8] mb-4" />

      {/* Text */}
      <p className="text-gray-600 ">
        {testimonial}
      </p>

      {/* Dashed Divider */}
      <div className="border-b border-dashed border-gray-300 my-4"></div>

      {/* Profile */}
      <div className="flex items-center gap-4">
        {/* Circle Avatar */}
        <div className="w-12 h-12 rounded-full bg-[#004E52]">
            <img src={user_photoURL} alt="" />
        </div>

        {/* Name & Role */}
        <div>
          <h3 className="font-semibold text-lg text-[#004E52]">
            {userName}
          </h3>
          <p className="text-gray-500 text-sm">Senior Product Designer</p>
        </div>
      </div>
    </div>
    );
};

export default ReviewCard;