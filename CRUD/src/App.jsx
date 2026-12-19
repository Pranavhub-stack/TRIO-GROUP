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

  const [user, setuser] = useState([])
  
  const submitHandler = (e) =>{

    e.preventDefault();
    const oldUser = [...user];

    oldUser.push({
      name,email,tel,position
    }
    );

    console.log(oldUser);

    setuser(oldUser);

    localStorage.setItem("Kajal",JSON.stringify(oldUser));

    setEmail('');
    setName('');
    setPosition('');
    settel('');
    
  }

  let localData = JSON.parse(localStorage.getItem("Kajal"));
  console.log(localData);
  
  // localStorage.clear();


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
    </div>
  );
};

export default App;

