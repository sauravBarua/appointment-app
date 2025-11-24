// "use client";

// import { useGetAllDoctorsQuery } from "@/redux/api/doctorApi";

// export default function DebugDoctors() {
//   const { data, isLoading, error } = useGetAllDoctorsQuery({});

//   console.log("Debug Component - Raw data:", data);
//   console.log("Debug Component - IsLoading:", isLoading);
//   console.log("Debug Component - Error:", error);

//   return (
//     <div className="p-4 bg-gray-100 m-4 rounded">
//       <h2 className="font-bold mb-2">Debug Information:</h2>
//       <div>
//         <strong>Loading:</strong> {isLoading ? "Yes" : "No"}
//       </div>
//       <div>
//         <strong>Error:</strong> {error ? JSON.stringify(error) : "None"}
//       </div>
//       <div>
//         <strong>Data:</strong> {data ? JSON.stringify(data, null, 2) : "None"}
//       </div>
//       <div>
//         <strong>Doctors Count:</strong> {data?.doctors?.length || 0}
//       </div>
//     </div>
//   );
// }
