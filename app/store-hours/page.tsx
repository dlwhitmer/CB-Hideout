import BackButton from "../backButton";


  export default function StoreHours() {
  return (
    <section className="min-h-screen pt-2 flex flex-col items-center">
        <BackButton/>
      {/* HEADING */}
      <h1 className="text-2xl font-bold underline text-center mb-2">
        Store Hours
      </h1>
      <div className="grid grid-cols-3 ">
        {/* DAYS COLUMN */}
        
        <div className="border w-40 text-center h-fit border-black">
          <p className="border-b-4 border-red-600 text-lg font-bold w-40">Week Days</p>
          <p className="border-b border-black p-2">Monday</p>
          <p className="border-b border-black p-2">Tuesday</p>
          <p className="border-b border-black p-2">Wednesday</p>
          <p className="border-b border-black p-2">Thursday</p>
          <p className="border-b border-black p-2">Friday</p>
          <p className="border-b border-black p-2">Saturday</p>
          <p className="p-2">Sunday</p>
        </div>

        {/* OPEN COLUMN */}
        <div className="border w-40 text-center h-fit border-black">
          <p className="border-b-4 border-red-600 text-lg font-bold w-40">Open</p>
          <p className="border-b border-black p-2">9:00 AM</p>
          <p className="border-b border-black p-2">9:00 AM</p>
          <p className="border-b border-black p-2">9:00 AM</p>
          <p className="border-b border-black p-2">9:00 AM</p>
          <p className="border-b border-black p-2">9:00 AM</p>
          <p className="border-b border-black p-2">10:00 AM</p>
          <p className="p-2">Closed</p>
        </div>

        {/* CLOSE COLUMN */}
        <div className="border w-40 text-center h-fit border-black">
        <p className="border-b-4 border-red-600 text-lg font-bold w-40">Close</p> 
          <p className="border-b border-black p-2">6:00 PM</p>
          <p className="border-b border-black p-2">6:00 PM</p>
          <p className="border-b border-black p-2">6:00 PM</p>
          <p className="border-b border-black p-2">6:00 PM</p>
          <p className="border-b border-black p-2">6:00 PM</p>
          <p className="border-b border-black p-2">5:00 PM</p>
          <p className="p-2">Closed</p>
        </div>
      </div>
    </section>
  );
}
