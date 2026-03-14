import { useEffect, useReducer } from "react";
import { favoriteReducer } from "../reducer/favoriteReducer";

export default function PhotoCard({ photo }) {
  console.log(photo);
  const saveValue = JSON.parse(localStorage.getItem(`like-${photo.id}`)) || false

  const [like, dispatch] = useReducer(favoriteReducer, saveValue);

  const handleLike = () => {
    dispatch({ type: "like" });

  };
  useEffect(() => {
    localStorage.setItem(`like-${photo.id}`, JSON.stringify(like));
  }, [like, photo.id]);
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg">
      <img className="w-full" src={photo.download_url} alt={photo.author} width="200" />
      <div className="px-6 py-4 flex  items-center justify-between">
        <p className="text-gray-700 ">
          {photo.author}
        </p>
        <button onClick={handleLike}>
          {like ? "❤️" : "🤍 "}
        </button>
      </div>

    </div>
  )
}