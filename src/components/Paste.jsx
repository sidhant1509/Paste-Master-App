import { Calendar, Copy, Eye, PencilLine, Trash2 } from "lucide-react";

import React, { useState } from "react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import { useNavigate } from "react-router-dom";

const Paste = () => {
  const navigate = useNavigate();

  const pastes = useSelector((state) => state.paste.pastes);

  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = pastes.filter(
    (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase())
    // when searchTerm is empty pastes.filter return all the pastes
  );

  return (
    <div className="w-full h-full py-5 max-w-[950px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-8">
        {" "}
        <div className="w-full flex gap-3 px-4 py-2 mt-3">
          {" "}
          {/*border-[rgba(128,121,121,0.3)]*/}{" "}
          <input
            className="w-full bg-transparent  text-black border border-input rounded-md pl-4 p-2 h-[60px] border-[rgba(110,106,106,0.43)]"
            type="search"
            placeholder="Search here..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />{" "}
        </div>
        {/* All Pastes */}
        <div className="flex flex-col py-2 rounded-[0.6rem] bg-gray-700">
          <h2 className="flex justify-center mx-3 text-4xl font-bold border-b border-[rgba(128,121,121,0.3)] pb-2 pt-2 bg-white rounded-[0.3rem]">
            All Pastes
          </h2>{" "}
          <div className="w-full px-2 pt-2 flex flex-col gap-y-2 ">
            {filteredData.length > 0 &&
              filteredData.map((paste) => {
                return (
                  <div
                    className="border border-[rgba(128,121,121,0.3)] w-full gap-y-6 justify-between flex flex-col sm:flex-row p-4 rounded-[0.3rem] bg-white"
                    key={paste?._id}
                  >
                    {/* heading and Description */}
                    <div className="w-[50%] flex flex-col space-y-3">
                      <p className="text-4xl font-semibold ">{paste?.title}</p>
                      <p className="text-sm font-normal line-clamp-3 max-w-[80%] text-[#707070]">
                        {paste?.content}
                      </p>
                    </div>

                    {/* buttons */}
                    <div className="flex flex-col gap-y-4 sm:items-end">
                      <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                        <button
                          className="p-2 rounded-[0.2rem] bg-white border border-[#c7c7c7] hover:bg-transparent group hover:border-green-500 focus:outline-none"
                          onClick={() => navigate(`/?pasteId=${paste?._id}`)}
                        >
                          <PencilLine
                            className="text-black group-hover:text-green-500"
                            size={20}
                          />
                          {/* this button create key value in the url that triggers the useSearchParams in home to create urlPasteId */}
                        </button>

                        <button
                          className="p-2 rounded-[0.2rem] bg-white border border-[#c7c7c7]  hover:bg-transparent group hover:border-yellow-500"
                          onClick={() => navigate(`/pastes/${paste?._id}`)}
                        >
                          <Eye
                            className="text-black group-hover:text-yellow-500"
                            size={20}
                          />
                          {/* <link href={`/pastes/${paste?._id}`}>View</link>{" "} */}
                          {/* this button triggers the ViewPaste */}
                        </button>

                        <button
                          className="p-2 rounded-[0.2rem] bg-white border border-[#c7c7c7]  hover:bg-transparent group hover:border-pink-500"
                          onClick={() => dispatch(removeFromPastes(paste?._id))}
                        >
                          <Trash2
                            className="text-black group-hover:text-pink-500"
                            size={20}
                          />
                        </button>

                        <button
                          className="p-2 rounded-[0.2rem] bg-white border border-[#c7c7c7]  hover:bg-transparent group hover:border-blue-500"
                          onClick={() => {
                            navigator.clipboard.writeText(paste?.content);
                            toast.success("copied to clipboard");
                          }}
                        >
                          <Copy
                            className="text-black group-hover:text-blue-500"
                            size={20}
                          />
                        </button>
                        {/* <button>Share</button> */}
                      </div>

                      <div className="gap-x-2 flex ">
                        <Calendar className="text-black" size={20} />
                        {new Date(paste.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>{" "}
        </div>
      </div>
    </div>
  );
};
export default Paste;
