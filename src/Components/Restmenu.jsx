import React, { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom';

const Restmenu = () => {
    const [menu,setmenu] = useState([]);
    // const vid = useRef(null)
    const [uid]= useState(Math.floor(Math.random()*30))

    useEffect(()=>{
     menuData();
      // vid.current = Math.floor(Math.random()*30)
     
   },[]);
    
  //  const{resID} = useParams()


 

    const menuData = async () => {
        try {
            const response = await fetch("https://dummyjson.com/recipes");
            if(!response.ok){
               throw new Error(`Error status${response.status}`)
            }
            const text = await response.text()
            if(!text){
                console.log("empty data response")
                return;
            }
            const data = JSON.parse(text); // parse safely
      
            setmenu(data?.recipes[uid])
          
        } catch (error) {
            console.error(error.message);
        }
    }

  if (!menu) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading recipe...
      </div>
    );
  }

    return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* Image */}
        <div className="relative ">
          <img
            src={menu.image}
            alt={menu.name}
            className="w-full h-80 object-cover"
          />

          <span className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-full font-semibold shadow">
            ⭐ {menu.rating}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">

          <h1 className="text-3xl font-bold text-gray-800">{menu.name}</h1>

          <p className="text-gray-600">
            <span className="font-semibold text-gray-800">Cuisine:</span>{" "}
            {menu.cuisine}
          </p>

          {/* Ingredients */}
          <div>
            <h2 className="text-xl font-semibold mb-2">Ingredients</h2>

            <ul className="grid grid-cols-2 gap-2">
              {menu.ingredients?.map((item, index) => (
                <li
                  key={index}
                  className="bg-gray-100 px-3 py-1 rounded-md text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div>
            <h2 className="text-xl font-semibold mb-2">Instructions</h2>

            <p className="text-gray-600 leading-relaxed">
              {menu.instructions}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Restmenu  