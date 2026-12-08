import BackButton from "../backButton";
import Link from "next/link";
export default function AboutUs() {
  return (
    <div className="min-h-screen pt-4 bg-[url('/images/backgrounds/bg-5.webp')] bg-no-repeat bg-size-[100%_100%]">
      <div className="text-center">
        <BackButton/>
      </div>
      <Link
      href="/about/story" scroll={true}
      >
        <h1 className="text-center pb-2 underline text-white text-2xl">Our Story</h1>
      </Link>
      <Link
      href="/about/love" scroll={true}
      >
        <h1 className="text-center pb-2 underline text-white text-2xl">What We Love</h1>
      </Link>
      <Link
      href="/about/offer" scroll={true}
      >
        <h1 className="text-center pb-2 underline text-white text-2xl">What We Offer</h1>
      </Link>
      <div>
        <p className="text-black text-center text-bold text-xl">
        
        </p>
      </div>
     
    </div>
  );
}
