import { CDN_URL } from "../Utils/constData";



const RestaurantCard = ({resData}) => {

  const {
    cloudinaryImageId,
    name,
    cuisines,
    avgRating,
    costForTwo,
    sla,
  } = resData?.info;
  return (
    <div className="w-50 h-auto rounded  bg-[#faf5ef] m-4 p-4  shadow-[8px_0px_6px_3px_rgba(0,0,0,0.2)] hover:border-2 border-gray-400 ">
      <img
        className="rounded-lg"
        alt="res-logo"
        src={CDN_URL + cloudinaryImageId}
      />
      <h3 className="font-bold py-2 text-lg">{name}</h3>
      <p className="truncate text-md text-gray-800 pb-2 ">{cuisines.join(", ")}</p>
      <p>⭐{avgRating} - Stars . {sla?.slaString}</p>
      <h5>- {costForTwo}</h5>
      <h5></h5>
    </div>
  );
};
export default RestaurantCard;