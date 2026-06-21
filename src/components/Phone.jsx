import { useLoaderData } from "react-router";

const Phone = () => {
  const phone = useLoaderData();

  return (
    <div>
      <h1>{phone.name}</h1>
      <img
        style={{ width: "150px", height: "150px" }}
        src={phone.image}
        alt={phone.name}
      />
    </div>
  );
};

export default Phone;
