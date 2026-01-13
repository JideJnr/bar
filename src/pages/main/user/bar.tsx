import { useParams } from "react-router-dom";
import { IonPage, useIonRouter } from "@ionic/react";
import { BackFormContainer, DetailRow, FormHeader } from "../../../components/forms";
import { getNameInitials } from "../../../utils/getInitials";
import Footer from "../../../components/footer/footer";
import { formatFirestoreDate } from "../../../utils/utilities";

const UserDetails = () => {
  const router = useIonRouter();
  const { id } = useParams<{ id: string }>();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  const customer = []
  

  return (
    <IonPage>
            
      <FormHeader />
      <BackFormContainer title="" subtitle="" className="max-w-2xl">
        <div className="w-full flex flex-col  gap-8 text-gray-800 capitalize">

            {/* Profile Image and Basic Info */}
            <div className="flex items-center gap-4">
              {customer?.userImg ? (
                <img
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border"
                  src={customer?.userImg}
                  alt={customer?.fullName}
                />
              ) : (
                <div className="w-16 h-16 md:w-20 md:h-20  flex items-center justify-center rounded-full bg-gray-100 border text-gray-600 font-bold text-xl uppercase">
                  {getNameInitials(customer?.fullName||'guest' )}
                </div>
              )}

              <div className="flex flex-col text-sm gap-1"                 >
                <h2 className="text-xl font-semibold capitalize">{customer?.fullName}</h2>
                <span>{customer?.phone}</span>
              </div>
            </div>



            {/* Personal Information */}
            <div className="flex flex-col gap-2">
          
              <div className="text-sm text-gray-600  px-2 flex flex-col gap-2">
                <h3 className="text-lg font-semibold">Personal Information</h3>
                  <DetailRow label="Username" value={customer?.userName || 0} />
                  <DetailRow label="Email" value={customer?.email||0} />
                  <DetailRow label="Address " value={customer?.address || 0} />
                  <DetailRow label="Created At" value={String(formatFirestoreDate(customer?.createdAt) || "")} />
              

              </div>
            </div>



      
     


          <Footer/>
        </div>
      </BackFormContainer>
    </IonPage>
  );
};

export default UserDetails;
