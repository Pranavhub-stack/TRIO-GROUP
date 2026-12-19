import React, { use, useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
<<<<<<< HEAD
  const [position, setPosition] = useState("");
=======
  const [tel, settel] = useState("");
>>>>>>> 159f64208d76f4e5b2bf336969aa37007715720d
  return (
    <div className="min-h-screen w-full bg-gray-500 flex items-center justify-center p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault(); // to prevent reload .....
<<<<<<< HEAD
          console.log(name,email,position);
=======
          console.log(name,email,tel);
>>>>>>> 159f64208d76f4e5b2bf336969aa37007715720d
        }}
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
        onChange={(e)=>{
          setEmail(e.target.value)
        }}
          type="email"
          value={email}
          placeholder="Enter your email"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <input onChange={(e)=>{
         // console.log(e.target.value)
          settel(e.target.value)
        }}
          type="tel"
          placeholder="Enter your number"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <input
          onChange={(e)=>{
            console.log(e.target.value)
            setPosition(e.target.value)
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
