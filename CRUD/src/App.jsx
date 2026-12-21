// let num = "Swarup";
// let num2 = "Pranav";
// let num3 = "Snehal";
// let sum = [
//   {
//     abc: num,
//     cda: num2,
//     dfa: num3,
//   },
// ]

// localStorage.setItem("userName", JSON.stringify(sum));

// console.log(JSON.parse(localStorage.getItem("userName")));

import React, { useEffect, useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");
  const [tel, settel] = useState("");

  // const [userData, setUserData] = useState([JSON.parse(localStorage.getItem("Soham"))||[]]);

  const [userData, setUserData] = useState(
  JSON.parse(localStorage.getItem("Soham")) || []
);


const DeleteHandler =(id)=>{
  const updatedUserData = userData.filter((item) => {
    return item.id !== id;
  });

  setUserData(updatedUserData);
}

  const submitHandler = (e) => {
    e.preventDefault(); // to prevent reload .....
    // console.log(name,email,position);
    console.log(name, email, tel, position);

    const oldUser = [...userData]; // [{},{}]

    oldUser.push({
        
      name,
      email,
      tel,
      position,
    }); // [{},{},{}]

    setUserData(oldUser);

    localStorage.setItem("Soham", JSON.stringify(oldUser));



    setName("");
    setEmail("");
    setPosition("");
    settel("");

  };

  
//  let local =   
//  console.log(local);

  

  // useEffect(() => {
  //   if (userData) {
  //     // console.log(userData);
  //   }
  // }, [userData]);

  return (
    <div className="min-h-screen w-full bg-gray-500 flex items-center justify-center p-4">
      <form
        onSubmit={submitHandler}
        className="w-full max-w-md bg-black p-8 rounded-2xl shadow-2xl space-y-5"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Contact Form
        </h2>

        <input
          onChange={(e) => {
            // console.log(e.target.value);
            setName(e.target.value);
          }}
          value={name}
          type="text"
          placeholder="Enter your name"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <input
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          type="email"
          value={email}
          placeholder="Enter your email"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <input
          onChange={(e) => {
            // console.log(e.target.value)
            settel(e.target.value);
          }}
          value={tel}
          type="tel"
          placeholder="Enter your number"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <input
          onChange={(e) => {
            // console.log(e.target.value)
            setPosition(e.target.value);
          }}
          value={position}
          type="text"
          placeholder="Enter your Position"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <button
         
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
        >
          Submit
        </button>
      </form>

      {/* {userData.map((user, index)=>{
        return(
          <div key= {index} >
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.tel}</p>
            <p>{user.position}</p>
          </div>
        )
      })} */}


          
<div className="flex flex-wrap gap-5">

  {userData.map((user, index) => {
    return (
      <div key={index} className="bg-white p-6 rounded-xl shadow-md w-72">

        <h2 className="text-xl font-bold">{user.name}</h2>
        <p>{user.email}</p>
        <p>{user.tel}</p>
        <p>{user.position}</p>

        <div className="flex gap-4 mt-5">
          <button className="bg-blue-500 text-white px-5 py-3 rounded-xl">
            Update
          </button>

          <button
           onClick={() => DeleteHandler(user.id)}
           className="bg-red-500 text-white px-5 py-3 rounded-xl">
            Delete
          </button>
        </div>

      </div>
    );
  })}

</div>
    </div>

    
  );
};

export default App;

