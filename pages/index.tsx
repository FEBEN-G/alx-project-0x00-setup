import React from "react";
import Link from "next/link";

const Home: React.FC = () => {
  return (
    <main className="flex flex-col h-screen justify-center items-center text-4xl font-semibold">
      <h1>Airbnb Application Clone system</h1>
      <button className="border px-3 py-1 text-lg mt-3 bg-blue-500 text-white rounded-full">
        <Link href="/landing">Get Started</Link>
      </button>
    </main>
  );
};

export default Home;

// import React from "react";
// import Card from "@/components/Card";
// import Pill from "@/components/Pill";
// import Button from "@/components/Button";

// const Home: React.FC = () => {
//   return (
//     <main className="flex flex-col h-screen justify-center items-center text-4xl font-semibold">
//       <h1>Airbnb Application Clone system</h1>
//       <button className="border px-3 py-1 text-lg mt-3 bg-blue-500 text-white rounded-full">
//         Get Started
//       </button>

//       {/* Render Card components */}
//       <div className="mt-10 flex gap-4 flex-wrap justify-center">
      
//         <Pill title="Top Villa" />
//         <Pill title="Self CheckIn" />
//         <Pill title="Free Parking" />
//           <Card />
//           <Button title="Learn More" />
//           <Button title="Book Now" />
//           <Button title="Share" />
//           <Button title="Add to Wishlist" />
//       </div>
//     </main>
//   );
// };

// export default Home;
