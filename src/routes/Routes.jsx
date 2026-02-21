import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import Coverage from "../pages/Coverage/Coverage";
import AuthLayout from "../layouts/AuthLayout";
import Register from "../pages/auth/Register/Register";
import Login from "../pages/auth/Login/Login";
import PrivateRoute from "./PrivateRoute";
import Rider from "../pages/Rider/Rider";
import SendParcel from "../pages/SendParcel/SendParcel";
import DashBoardLayout from "../layouts/DashBoardLayout";
import MyParcels from "../pages/Dashboard/MyParcels/MyParcels";
import Payment from "../pages/Dashboard/Payment/Payment";
import PaymentSuccess from "../pages/Dashboard/Payment/PaymentSuccess";
import PaymentCancelled from "../pages/Dashboard/Payment/PaymentCancelled";
import PaymentHistory from "../pages/PaymentHistory/PaymentHistory";
import ApproveRiders from "../pages/Dashboard/ApproveRiders/ApproveRiders";

import AdminRoute from "./AdminRoute";
import UsersManagement from "../pages/Dashboard/UsersManagement/UsersManagement";
import AssignRiders from "../pages/Dashboard/AssignRiders/AssignRiders";
import AssignedDeliveries from "../pages/Dashboard/AssignedDeliveries/AssignedDeliveries";
import RiderRoute from "./RiderRoute";
import CompletedDeliveries from "../pages/Dashboard/CompletedDeliveries/CompletedDeliveries";


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children:[
        {
            index: true ,
            Component: Home
        },
        {
            path: "/rider" ,
            element: <PrivateRoute><Rider></Rider></PrivateRoute>,
            loader: ()=> fetch("/serviceCenters.json").then(res => res.json())
        },
        {
            path: "/send-parcel" ,
            element: <PrivateRoute><SendParcel></SendParcel></PrivateRoute>,
            loader: ()=> fetch("/serviceCenters.json").then(res => res.json())
        },
        {
            path: "/coverage" ,
            Component: Coverage,
            loader: ()=> fetch("/serviceCenters.json").then(res => res.json())
        },
    ]
  },
  {
    path: "/",
    Component: AuthLayout,
    children:[
        {
            path: "/login" ,
            Component: Login
        },
        {
            path: "/register" ,
            Component:Register,
           
        },
        
    ]
  },
  {
    path: "dashboard",
    element: <PrivateRoute><DashBoardLayout></DashBoardLayout></PrivateRoute>,
    children:[
        {
            path: "my-parcels",
            Component: MyParcels
        },
        {
            path: "payment-history",
            Component: PaymentHistory
        },
        // admin only routes
        {
            path: "approve-riders",
            element: <AdminRoute><ApproveRiders></ApproveRiders></AdminRoute>
        },
        {
            path: "assign-riders",
            element: <AdminRoute><AssignRiders></AssignRiders></AdminRoute>
        },
        {
            path: "users-management",
            // Component: UsersManagement
            element: <AdminRoute><UsersManagement></UsersManagement></AdminRoute>
        },

        // rider only routes
        {
            path: "assigned-deliveries",
            // Component: UsersManagement
            element: <RiderRoute><AssignedDeliveries></AssignedDeliveries></RiderRoute>
        },
        {
            path: "completed-deliveries",
            // Component: UsersManagement
            element: <RiderRoute><CompletedDeliveries></CompletedDeliveries></RiderRoute>
        },
        {
            path: "payment/:parcelId" ,
            Component:Payment,
           
        },
        {
            path: "payment-success" ,
            Component:PaymentSuccess,
           
        },
        {
            path: "payment-cancelled" ,
            Component: PaymentCancelled,
           
        },
        
    ]
  },
]);

export default router