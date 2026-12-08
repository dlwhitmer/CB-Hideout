import { getCurrentUser } from "../../../../lib/auth/getCurrentUser";
import BackButton from "../../../backButton";

export default async function AccountOverview() {
  const user = await getCurrentUser();
  return (
    <section>
      <div className="text-center"><BackButton/></div>
      <div className="text-3xl font-semibold text-[#fff] mb-3 text-center">
        <h2>Personal Info</h2>
      </div>
      <section className="grid grid-cols-[120_160]  border-2">
      {/*LABEL COLUMN*/}
      <div className="border-r-2 bg-[#f8f2d4] text-center">
<p className="border-b " >First Name:</p>
<p className="border-b " >Last Name:</p>
<p className="border-b " >Username:</p>
<p className="border-b " >Email Adress:</p>
<p className="border-b " >Password:</p>

      </div>
      {/*VALUE COLUMN*/}
     <div className="border-r-2 bg-[#f8f2d4] text-center">
        <p className="border-b">{user.firstName}</p>
        <p className="border-b">{user.lastName}</p>
        <p className="border-b">{user.username}</p>
        <p className="border-b">{user.e_mail}</p>
        <p>********</p>
       
      </div>
      </section>
    </section>
  );
}