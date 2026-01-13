// src/routes/Routes.tsx
import React from "react";
import { Redirect, Route } from "react-router-dom";
import { IonRouterOutlet } from "@ionic/react";
import Bar from "../pages/main/home copy/page";
import Tab from "../pages/main/user/bar";

const Issue = React.lazy(() => import("../pages/main/issues/page"));
const Support = React.lazy(() => import("../pages/main/support/Support"));

const SalesStepOne = React.lazy(() => import("../components/forms/sales/step-one/page"));
const SalesStepTwo = React.lazy(() => import("../components/forms/sales/step-two/page"));

const ClientStepOne = React.lazy(() => import("../components/forms/client/step-one/page"));
const ClientStepTwo = React.lazy(() => import("../components/forms/client/step-two/page"));

const ExpenseStepOne = React.lazy(() => import("../components/forms/expenses/step-one/page"));
const ExpenseStepTwo = React.lazy(() => import("../components/forms/expenses/step-two/page"));

const BookingStepOne = React.lazy(() => import("../components/forms/booking/step-one/page"));
const BookingStepTwo = React.lazy(() => import("../components/forms/booking/step-two/page"));

const BookingPaymentStepOne = React.lazy(() => import("../pages/main/bookings/payment/step-one/page"));
const BookingPaymentStepTwo = React.lazy(() => import("../pages/main/bookings/payment/step-two/page"));

const RoomStepOne = React.lazy(() => import("../components/forms/room/step-one/page"));
const RoomStepTwo = React.lazy(() => import("../components/forms/room/step-two/page"));

const Welcome = React.lazy(() => import("../pages/authentication/welcome/page"));
const Signin = React.lazy(() => import("../pages/authentication/sign-in/page"));
const Signup = React.lazy(() => import("../pages/authentication/sign-up/step-one/page"));
const SignupContinue = React.lazy(() => import("../pages/authentication/sign-up/step-two/page"));

const UserDetails = React.lazy(() => import("../pages/main/user/details/UserDetails"));
const RecordDetails = React.lazy(() => import("../pages/main/home/details/record"));
const ExpensesDetails = React.lazy(() => import("../pages/main/home/details/expenses"));
const RoomDetails = React.lazy(() => import("../pages/main/room/details/RoomDetails"));
const BookingsDetails = React.lazy(() => import("../pages/main/bookings/details/BookingDetails"));
const StaffDetails = React.lazy(() => import("../pages/main/user/details/StaffDetails"));


const Staff = React.lazy(() => import("../pages/main/user/staff"));
const Bookings = React.lazy(() => import("../pages/main/bookings/page"));
const Analytics = React.lazy(() => import("../pages/main/analytics/page"));
const Main = React.lazy(() => import("../pages/main/Main"));

const Routes: React.FC = () => {
  return (
    <IonRouterOutlet>
      <div>
        <Route path="/" exact>
          <Redirect to="/welcome" />
        </Route>

        {/* PUBLIC ROUTES */}
        <Route path="/welcome" exact component={Welcome} />
        <Route path="/sign-in" exact component={Signin} />
        <Route path="/signup" exact component={Signup} />
        <Route path="/signup/steptwo" exact component={SignupContinue} />
        <Route path="/support" exact component={Support} />

        <Route path="/tab" exact component={Tab} />
        <Route path="/bar" exact component={Bar} />
        {/* PRIVATE ROUTES */}
        <Route path="/issue" exact component={Issue} />
         <Route path="/profile" exact component={StaffDetails} />
        <Route path="/staff/:id" exact component={StaffDetails} />
        <Route path="/staff" exact component={Staff} />
        <Route path="/bookings/:id" exact component={BookingsDetails} />
        <Route path="/expenses/:id" exact component={ExpensesDetails} />
        <Route path="/customer/:id" exact component={UserDetails} />
        <Route path="/record/:id" exact component={RecordDetails} />
        <Route path="/user/:id" exact component={UserDetails} />
        <Route path="/room/:id" exact component={RoomDetails} />
        <Route path="/user/edit/:id" exact component={ClientStepOne} />
        <Route path="/room/edit/:id" exact component={RoomStepOne} />
        <Route path="/bookings/edit/:id" exact component={BookingStepOne} />
        <Route path="/sales/stepone" exact component={SalesStepOne} />
        <Route path="/sales/steptwo" exact component={SalesStepTwo} />
        <Route path="/register/customer/stepone" exact component={ClientStepOne} />
        <Route path="/register/customer/steptwo" exact component={ClientStepTwo} />

        <Route path="/register/customer/stepone/:id" exact component={ClientStepOne} />
        <Route path="/register/customer/steptwo/:id" exact component={ClientStepTwo} />

        <Route path="/register/expenses/stepone" exact component={ExpenseStepOne} />
        <Route path="/register/expenses/steptwo" exact component={ExpenseStepTwo} />
        <Route path="/register/booking/stepone" exact component={BookingStepOne} />
        <Route path="/register/booking/steptwo" exact component={BookingStepTwo} />
        <Route path="/register/booking/payment/stepone" exact component={BookingPaymentStepOne} />
        <Route path="/register/booking/payment/steptwo" exact component={BookingPaymentStepTwo} />
        <Route path="/register/room/stepone" exact component={RoomStepOne} />
        <Route path="/register/room/steptwo" exact component={RoomStepTwo} />
        <Route path="/bookings" exact component={Bookings} />
        <Route path="/analytic" exact component={Analytics} />
        <Route path="/home" exact component={Main} />
      </div>
    </IonRouterOutlet>
  );
};

export default Routes;
