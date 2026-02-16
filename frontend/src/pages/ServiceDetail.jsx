import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ServiceDetail() {
  const { id } = useParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/services/${id}`)
      .then(res => setService(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!service) return <p>Loading service details...</p>;

  return (
    <div>
      <h1>{service.title}</h1>
      <p>{service.full_description}</p>
    </div>
  );
}
