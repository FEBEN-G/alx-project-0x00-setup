import React from "react";
import Card from "@/components/Card";
import Button from "@/components/Button";

const Landing: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-xl font-extralight mb-6">Landing Page</h1>

      {/* Render multiple cards */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <Card />
        <Card />
        <Card />
      </div>

      {/* Buttons showcase */}
      <div className="mt-8 flex gap-4 flex-wrap">
        <Button title="Small Rounded-sm" size="sm" rounded="rounded-sm" />
        <Button title="Medium Rounded-md" size="md" rounded="rounded-md" />
        <Button title="Large Rounded-full" size="lg" rounded="rounded-full" />
      </div>
    </div>
  );
};

export default Landing;


// import React from "react";
// import Card from "@/components/Card";
// import Button from "@/components/Button";

// const Landing: React.FC = () => {
//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-xl font-extralight">Landing Page</h1>

//       <div className="flex items-center gap-3 flex-wrap">
//         {/* sizes */}
//         <Button title="Small" size="sm" rounded="rounded-sm" />
//         <Button title="Medium" size="md" rounded="rounded-md" />
//         <Button title="Large" size="lg" rounded="rounded-full" />

//         {/* extra styles via className (e.g., your orange theme) */}
//         <Button
//           title="Orange MD"
//           size="md"
//           rounded="rounded-full"
//           className="bg-orange-600 hover:bg-orange-700"
//         />
//       </div>

//       <div className="flex flex-wrap gap-6">
//         <Card />
//         <Card />
//         <Card />
//       </div>
//     </div>
//   );
// };

// export default Landing;
