import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
const fetchData = async (search) => {
  const apiKey = "gNy7Gt9Anq2TuA-EE6e5xPZGCBsU-uVd5aWvYWOIgVk"; 
  const res = await fetch(
    `https://api.unsplash.com/search/photos?client_id=${apiKey}&query=${search}&per_page=20`
  );



  return res.json();
};

function App() {
  const [search, setSearch] = useState("cat");

  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    if (data.search) {
      setSearch(data.search);
    }
    reset();
  };

  
  const {
    data,
    isPending,
    isError,
    isFetching,
  } = useQuery({
    queryKey: ["unsplash", search],
    queryFn: () => fetchData(search),
    placeholderData: (previousData) => previousData,
  });

  if (isError) {
    return <div className="text-red-500 text-center">Error...</div>;
  }

  const imagesData = data?.results;

  return (
    <div className="pt-25 pb-25 flex flex-col items-center justify-center">
      <h1 className="text-[82px] text-[#645CFF] text-center font-bold">
        Unsplash Images
      </h1>

    
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-10 flex gap-4"
        
      >
        <input
        type="text"
          {...register("search")}
          placeholder="Search image..."
          className="border px-4 py-2 rounded-md w-75 border-white text-white"
        />
        <button
          type="submit"
          className="bg-[#645CFF] text-white px-6 py-2 rounded-md"
        >
          Search
        </button>
      </form>

     
      {(isPending || isFetching)}

      
      <div className="grid grid-cols-4 gap-[30px] mt-[100px] ">
        {imagesData?.map((img) => (
          <img
            key={img.id}
            src={img.urls.small}
            alt={img.alt_description}
            className="rounded-lg w-[300px] h-[200px] object-cover"
          />
        ))}
      </div>
    </div>
  );
}

export default App;
