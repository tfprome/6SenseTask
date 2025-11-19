import React, { useState, useEffect } from "react";

const DynamicForm = () => {
  const [rows, setRows] = useState(() => {
    const saved = localStorage.getItem("formRows");
    return saved ? JSON.parse(saved) : [];
  });

  const [current, setCurrent] = useState({ text: "", country: "" });
  const [showFields,setShowFields]=useState(true)

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem("formRows", JSON.stringify(rows));
  }, [rows]);

  const addRow = () => {
    setShowFields(true)
  };

  const handleChange = (field, value) => {
    setCurrent((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (current.text.trim() === "" || current.country === "") return;
    console.log(current)

    setRows((prev) => [...prev, current]);

    setCurrent({ text: "", country: "" });
    setSubmitted(false);
    setShowFields(false)
  };

  const deleteRow = (index) => {
    const updated = rows.filter((_, i) => i !== index);
    setRows(updated);
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6">

      <form
        onSubmit={handleSubmit}
        className="shadow-lg rounded-xl bg-gray-50 p-8 w-[450px] space-y-6 border border-gray-200 relative"
      >
        <button
          type="button"
          onClick={addRow}
          className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700"
        >
          +
        </button>

        <h2 className="text-2xl font-semibold text-black text-center">
          Dynamic Form
        </h2>

        {showFields && <div className="space-y-1">
          <div className="flex gap-3">
            <input
              type="text"
              value={current.text}
              onChange={(e) => handleChange("text", e.target.value)}
              placeholder="Enter text..."
              className="flex-1 border border-black p-3 rounded-lg"
            />

            <select
              value={current.country}
              onChange={(e) => handleChange("country", e.target.value)}
              className="flex-1 border border-black p-3 rounded-lg bg-white"
            >
              <option value="">--Select--</option>
              <option value="Argentina">Argentina</option>
              <option value="Brazil">Brazil</option>
              <option value="Germany">Germany</option>
              <option value="Scotland">Scotland</option>
            </select>
          </div>

          <div className="flex gap-4">
            <span className="flex-1 text-red-600 text-sm">
              {submitted && current.text.trim() === "" && "Required"}
            </span>
            <span className="flex-1 text-red-600 text-sm">
              {submitted && current.country === "" && "Required"}
            </span>
          </div>
        </div>}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Submit
        </button>
      </form>

      <h3 className="text-xl font-bold mt-10 mb-3">Saved Data (LocalStorage)</h3>

      <table className="border border-black w-[450px]">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">#</th>
            <th className="border p-2">Input</th>
            <th className="border p-2">Selected</th>
            <th className="border p-2">Delete</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <td className="border p-2">{i + 1}</td>
              <td className="border p-2">{row.text}</td>
              <td className="border p-2">{row.country}</td>
              <td className="border p-2 text-center">
                <button
                  className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                  onClick={() => deleteRow(i)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {rows.length === 0 && (
            <tr>
              <td colSpan={4} className="p-4 text-center text-gray-500">
                No saved data
              </td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
};

export default DynamicForm;
