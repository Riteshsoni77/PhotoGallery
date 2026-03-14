import { useEffect, useState } from "react";

export  default function UseFetchPhotos(){
     const [photos,setphotos]=useState([]);
     const [loading, setLoading] = useState(true);
      const [error, setError] = useState(null);

      useEffect(()=>{
       let url="https://picsum.photos/v2/list?limit=30";
        const fetchphoto= async()=>{
            try{
             const response= await fetch(url);
            const data= await response.json();
             setphotos(data);
            }catch (err){
                console.log(err)
            }finally{
                 setLoading(false);
            }

        };
        fetchphoto();

        
       
      },[]);
      return[ photos,loading,error]

}