import { IonPage, useIonRouter } from "@ionic/react";
import { useState } from "react";
import { toast } from "react-toastify";
import {
  BackFormContainer,
  FormHeader,
  FormInput,
  FormTextarea
} from "../../../../components/forms";
import Button from "../../../../components/button/button";
import Footer from "../../../footer/footer";

// -------------------
// Types
// -------------------


type Errors = {
  customer?: string;
  roomId?: string;
  checkInDate?: string;
  checkOutDate?: string;
};

export default function BookingStepOne() {
  const router = useIonRouter();
  const [formData, setFormData] = useState({
    drinkName: null,
    customerName: null,
  });

  const [errors, setErrors] = useState<Errors>({});
  const handleNext = () => {
    const errs: Errors = {};

    // ✅ Basic validations
    if (!formData.customerId) errs.customer = "Customer is required";
    if (!formData.roomId) errs.roomId = "Room is required";
    if (!formData.checkInDate) errs.checkInDate = "Check-in date is required";
    else if (!formData.checkOutDate) {
      errs.checkOutDate = "Check-out date is required";
    } 

    setErrors(errs);

    // ✅ If no errors → save & navigate
    if (Object.keys(errs).length === 0) {
      const updatedData: BookingData = {
        ...formData, // only booking info, no price calculation here
      };

      sessionStorage.setItem("bookingData", JSON.stringify(updatedData));

      router.push("/register/booking/steptwo", "forward", "replace");
    } else {
      toast.error("Please fix the errors before continuing.");
    }
  };

  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    setErrors(prev => ({
      ...prev,
      [name]: '',
    }));
  };

  return (
    <IonPage>
      <FormHeader />

      <BackFormContainer
        title="New Booking"
        subtitle="Step 1: Select room and dates"
        className="max-w-2xl"
      >
       <div>
        
       </div>

        <div className="pt-4 flex-col">
              <Button 
                text="Confirm" 
                type="submit" 
                className="w-full mt-8"
              />

                            <Button 
                text="Confirm" 
                type="submit" 
                className="w-full mt-8"
              />
        </div>

        <Footer/>
      </BackFormContainer>
    </IonPage>
  );
}
