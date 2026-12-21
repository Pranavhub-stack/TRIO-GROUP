import React, { useEffect, useState } from "react";

const STORAGE_KEY = "Soham";

const App = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");
  const [tel, setTel] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [userData, setUserData] = useState(() => {
    const savedUsers = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedUsers) ? savedUsers : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  }, [userData]);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPosition("");
    setTel("");
    setEditingId(null);
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setUserData((users) =>
        users.map((user) =>
          user.id === editingId
            ? { ...user, name, email, tel, position }
            : user
        )
      );
    } else {
      setUserData((users) => [
        ...users,
        { id: Date.now(), name, email, tel, position },
      ]);
    }

    resetForm();
  };

  const deleteHandler = (id) => {
    setUserData((users) => users.filter((user) => user.id !== id));
  };

  const updateHandler = (user) => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
    setTel(user.tel);
    setPosition(user.position);
  };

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
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          placeholder="Enter your name"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          value={email}
          placeholder="Enter your email"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <input
          onChange={(e) => setTel(e.target.value)}
          value={tel}
          type="tel"
          placeholder="Enter your number"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <input
          onChange={(e) => setPosition(e.target.value)}
          value={position}
          type="text"
          placeholder="Enter your Position"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
        >
          {editingId !== null ? "Update" : "Submit"}
        </button>
      </form>

      <div className="flex flex-wrap gap-5 ml-5">
        {userData.map((user) => (
          <div key={user.id} className="bg-white p-6 rounded-xl shadow-md w-72">
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.tel}</p>
            <p>{user.position}</p>

            <div className="flex gap-4 mt-5">
              <button
                type="button"
                onClick={() => updateHandler(user)}
                className="bg-blue-500 text-white px-5 py-3 rounded-xl"
              >
                Update
              </button>

              <button
                type="button"
                onClick={() => deleteHandler(user.id)}
                className="bg-red-500 text-white px-5 py-3 rounded-xl"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
