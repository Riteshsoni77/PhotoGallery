import { useCallback, useMemo, useState } from "react";
import PhotoCard from "../component/PhotoCard";
import UseFetchPhotos from "../hooks/useFetchPhotos";

export default function Gallery() {

  const [photos, loading, error] = UseFetchPhotos();
  const [search, setsearch] = useState("");

  const handleinput = useCallback((e) => {
    setsearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) => {
     return photo.author?.toLowerCase().includes(search.toLowerCase());
    }, [photos, search])

  })

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading photos...</p>;

  return (

    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-6">
        Photo Gallery
      </h1>

     <input
          className="w-full w-auto px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4"
          placeholder="Search by author name..."
          value={search}
          onChange={handleinput}
        />
     <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2 md:grid-cols-3 md:gap-2 lg:grid-cols-4 lg:gap-2">
     
        {filteredPhotos.map((photo) => (
          <PhotoCard key={photo.id} photo={photo} />
        ))}
      </div>
    </div>
  );

}