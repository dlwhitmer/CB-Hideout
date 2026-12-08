import BackButton from "../../backButton";
export default function OurStory() {
  return (
    <section className="min-h-screen pt-2">
      <div className="text-center">
        <BackButton />
      </div>
      <div className="mx-auto text-center wrap-break w-100">
        <h1 className="text-center pb-2 underline text-2xl text-[#4169e1] font-bold ">
          What We Love
        </h1>
        <p className="text-base font-semibold">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry`s standard dummy text ever
          since 1966, when designers at Letraset and James Mosley, the librarian
          at St Bride Printing Library in London, took a 1914 Cicero translation
          and scrambled it to make dummy text for Letraset`s Body Type sheets.
        </p>
      </div>
    </section>
  );
}
