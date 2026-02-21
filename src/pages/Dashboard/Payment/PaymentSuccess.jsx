import React from 'react';
import { useSearchParams } from 'react-router';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useEffect } from 'react';
import { useState } from 'react';

const PaymentSuccess = () => {
    const [paymentInfo , setPaymentInfo] = useState({})
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get("session_id")
    // console.log(sessionId)
    const axiosSecure = useAxiosSecure();

    useEffect(()=>{
        if(sessionId){
            axiosSecure.patch(`/payment-success?session_id=${sessionId}`)
        .then(res =>{
            console.log(res.data)
            setPaymentInfo({
                trackingId: res.data.trackingId,
                transactionId: res.data.transactionId
            })
        })
        }
    },[sessionId,axiosSecure])

    return (
        <div>
            <h2 className='text-4xl'>Payment Successful</h2>
            <p>transaction id : {paymentInfo.transactionId}</p>
            <p>tracking id : {paymentInfo.trackingId}</p>
        </div>
    );
};

export default PaymentSuccess;