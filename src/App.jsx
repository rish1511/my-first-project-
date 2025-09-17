import { useState } from "react";
import "./App.css";
import { FaCrosshairs } from "react-icons/fa";
import { Scrollbars } from "react-custom-scrollbars-2";

function App() {
  const [data, setdata] = useState("");
  const [list, setlist] = useState([]);
  const update = (e) => {
    setdata(e.target.value);
  };
  const add = () => {
    if (data.trim() === "") return;
    setlist([...list, data]);
    setdata("");
  };
  const handleDelete = (indexing) => {
    const newlist = list.filter((val, index) => index !== indexing);
    setlist(newlist);
  };
  return (
    <>
      <div className="h-[100vh] w-[100vw] bg-amber-200 flex flex-col justify-around items-center ">
        <div className="  flex  justify-center">
          <div className="bg-white h-[10vh] w-[35vw]  flex items-center gap-4 justify-center rounded-3xl">
            <input
              type="text"
              value={data}
              onChange={update}
              className="border-2 pl-2 border-gray-300 text-gray-700 rounded-3xl"
            />
            <button
              onClick={add}
              className="bg-amber-500 hover:bg-amber-400 transition px-5 py-1 rounded-3xl text-white text-xl font-bold"
            >
              Add Task
            </button>
          </div>
        </div>
        <div className="">
          <div className="flex justify-center w-[100vw] h-[60vh] ">
            {list.length === 0 ? (
              <p className="text-center text-gray-500">No tasks added yet!</p>
            ) : (
              <Scrollbars>
                <ul className="list- flex flex-col  gap-7 bg-white  p-5  border rounded-2xl overflow-auto w-full max-w-3xl mx-auto">
                  <li className="flex items-center  relative text-2xl w-2xl">
                    <p className="absolute left-8">NO.</p>{" "}
                    <p className="absolute left-56 ">Todo</p>{" "}
                    <p className="absolute right-8">delete</p>
                  </li>
                  {list.map((value, index) => (
                    <li
                      key={index}
                      className="flex items-center relative w-2xl"
                    >
                      <p className="absolute left-10">{index + 1}.</p>
                      <p className="absolute left-56 ">{value}</p>
                      <p
                        onClick={() => handleDelete(index)}
                        className="absolute right-16 cursor-pointer"
                      >
                        <FaCrosshairs size={15} />
                      </p>
                    </li>
                  ))}
                </ul>
              </Scrollbars>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
