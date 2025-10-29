import { Copy, PlusCircle, PenLine, BookMarked } from "lucide-react";
import toast from "react-hot-toast";
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { updateToPastes, addToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const urlPasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (urlPasteId) {
      const paste = allPastes.find((p) => p._id === urlPasteId);
      setTitle(paste.title);
      setValue(paste.content);
    }
  }, [urlPasteId]);

  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: urlPasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (urlPasteId) {
      //update
      dispatch(updateToPastes(paste));
    } else {
      //create
      dispatch(addToPastes(paste));
    }

    //after creation or updation
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  const resetPaste = () => {
    setTitle("");
    setValue("");
    setSearchParams({});
    // navigate("/");
  };

  return (
    <div className="w-full h-full py-10 max-w-[900px] mx-auto px-5 lg:px-0 ">
      <div className="flex flex-col gap-y-5 items-start">
        <div className="w-full flex flex-row gap-x-4 justify-between items-center ">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            // Dynamic width based on whether pasteId is present
            className={`${
              urlPasteId ? "w-[80%] " : "w-[85%] "
            } text-black border border-input rounded-md p-2 h-[60px] border-[rgba(128,121,121,0.3)]`}
          />
          <button
            className="text-white bg-cyan-700 hover:bg-cyan-800 focus:ring-4 focus:ring-cyan-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-cyan-600 dark:hover:bg-cyan-700"
            onClick={createPaste}
          >
            {urlPasteId ? "Update Paste" : "Create My Paste"}
          </button>

          {urlPasteId && (
            <button
              className="text-white bg-cyan-700 hover:bg-cyan-800 focus:ring-4 focus:ring-cyan-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-cyan-600 dark:hover:bg-cyan-700"
              onClick={resetPaste}
            >
              <PlusCircle size={20} />
            </button>
          )}
        </div>

        {/* textarea border */}
        <div
          className={`w-full flex flex-col items-start relative rounded-lg bg-opacity-10 border border-[rgba(128,121,121,0.3)] backdrop-blur-2xl`}
        >
          {/* textarea header */}
          <div
            className={`w-full rounded-t flex items-center justify-between gap-x-4 px-4 py-2 border-b border-[rgba(128,121,121,0.3)] bg-gray-700`}
          >
            {/* {" "}  three color dots */}
            <div className="pl-3.5 w-full flex gap-x-[6px] items-center select-none group">
              {/* <div className="w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(255,95,87)]" />

              <div
                className={`w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(254,188,46)]`}
              />

              <div className="w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(45,200,66)]" /> */}
              <BookMarked className="text-white" />
            </div>
            {/* ends three color dots */}.{/* Circle and copy btn */}
            <div
              className={`w-fit rounded-t flex items-center justify-between gap-x-4 px-4`}
            >
              {/*Copy  button */}
              <button
                className={`flex justify-center items-center text-white transition-all duration-300 ease-in-out group`}
                onClick={() => {
                  navigator.clipboard.writeText(value);
                  toast.success("Copied to Clipboard", {
                    position: "top-right",
                  });
                }}
              >
                <Copy className="group-hover:text-sucess-500" size={20} />
              </button>
            </div>
            {/* ends textarea header */}
          </div>

          <textarea
            className="w-full p-3  focus-visible:ring-0"
            value={value}
            placeholder={"Enter content here..."}
            onChange={(e) => setValue(e.target.value)}
            rows={20}
          />
        </div>
      </div>
    </div>
  );
};
export default Home;
