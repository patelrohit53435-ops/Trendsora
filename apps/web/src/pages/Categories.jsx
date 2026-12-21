// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function Categories() {
//   const [categories, setCategories] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const getCategories = async () => {
//       try {
//         const res = await axios.get(
//           "http://localhost:5000/api/category/all-category",
//         );

//         if (res.data.success) {
//           setCategories(res.data.categories);
//         }
//       } catch (error) {
//         console.log(error);
//       }
//     };

//     getCategories();
//   }, []);

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center mb-4">Shop By Category</h2>

//       <div className="row">
//         {categories.map((item) => (
//           <div className="col-md-4 mb-4" key={item._id}>
//             <div
//               className="card p-4 text-center"
//               style={{ cursor: "pointer" }}
//               onClick={() => navigate(`/Shop?category=${item._id}`)}
//             >
//               <h4>{item.name}</h4>
//               <button className="btn btn-dark mt-2">Explore Now</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
