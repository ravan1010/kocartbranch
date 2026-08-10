import { useEffect, useState } from 'react'
import Navbar from '../componetstoowner/navbertoowner'
import api from '../api';


const AutoActive = () => {


  const [auto, setauto] = useState([]);
  const [loading, setLoading] = useState(true);
  
  

  // const [error, setError] = useState('');
  // const [success, setsuccess] = useState('');
const fetchAuto = async () => { 
      try {
        const res = await api.get("/api/marchent/data");
        setauto(res.data.auto);
      } catch (err) {
        console.error(err);
      } finally {          
        setLoading(false);
      }
    };

  useEffect(() => {
     // 🔽 Fetch inactive vendors
    

    fetchAuto()
  }, [])



  // 🔽 Activate vendor
    const activateAuto = async (id) => {
      try {
        await api.post(`/api/auto/active/${id}`);
  
        // remove activated vendor from UI
        setauto((prev) => prev.filter((v) => v._id !== id));
        fetchAuto();
  
      } catch (err) {
        console.error(err);
      }
    };

  
    if (loading) return <p>Loading...</p>;

  return (
    <div>
      <>
        <Navbar />

        <div className="p-6 max-w-6xl mx-auto space-y-6">

      <h2 className="text-2xl font-bold mb-4">Pending Auto partner</h2>

      {auto.length === 0 ? (
        <p>No Delivery partner pending</p>
      ) : (
        <div className="grid gap-4">
          {auto.map((boy) => (
            <div
              key={boy._id}
              className="p-4 border rounded-xl flex justify-between items-center shadow"
            >
              <div>
                <h3 className="font-semibold">{boy.name || `ko`}</h3>
                <p className="text-sm text-gray-500">{boy.email || `ko`}</p>
                <p>{boy.serviceType}</p>
                                <p>{boy.Number}</p>
                <p>{boy.vehicalNO}</p>
                <p>{boy.vehicalName}</p>

              </div>

              <button
                onClick={() => activateAuto(boy._id)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Activate
              </button>
            </div>
          ))}
        </div>
      )}


        </div>
      </>

    </div>
  )
}

export default AutoActive
