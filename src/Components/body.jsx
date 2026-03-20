import { Link } from "react-router-dom";
import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";

const Body = () => {

  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [searchText, setsearchText] = useState("")
  const [filterRestaurant, setfilterRestaurant] = useState([])


  const apiData = async () => {
    try {
      const response = await fetch("https://proxy.corsfix.com/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.2659074&lng=77.4123565&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
      if (!response.ok) {
        throw new Error(`Error code ${response.status}`)
      }

      const json = await response.json()

      setListOfRestaurants(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
      setfilterRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)


    } catch (error) {
      console.error(error.message)
    }
  }

  useEffect(() => {
    apiData()
  }, [])

  return (
    <div className="p-2">
      <div className="flex justify-between  my-8">
        <div className="">
          <input
          className="border shadow-md border-gray-600 rounded-md py-0.5 px-1"
            type="text"
            value={searchText} 
            onChange={(e) => {
              setsearchText(e.target.value)
            }} />
            
          <button className="border shadow-md border-gray-600 rounded-md ml-1 py-0.5 px-2 cursor-pointer text-white bg-black"
            onClick={() => {
              const filteredres = listOfRestaurants.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              )
              setfilterRestaurant(filteredres)
            }}>
            Search
          </button>
        </div>

        <button
          className="border shadow-md border-gray-600 rounded-sm py-0.5 px-2 cursor-pointer text-white bg-black"
          onClick={() => {
            const filteredList = listOfRestaurants.filter(
              (res) => res.info.avgRating > 4
            );
            setfilterRestaurant(filteredList);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>

      <div className="flex flex-wrap justify items-center px-6">
        {filterRestaurant.map((restaurant) => (
          <Link to={'/Restmenu/' + restaurant?.info?.id} key={restaurant?.info?.id} ><RestaurantCard  resData={restaurant} /></Link>
        ))}
      </div>
    </div>
  );
};
export default Body;