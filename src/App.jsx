import { useEffect, useState } from "react";
import { CalendarCheck } from "lucide-react";
import ServiceForm from "./components/ServiceForm";
import ServiceList from "./components/ServiceList";

function App() {
  const [services, setServices] = useState(() => {
    const savedServices = localStorage.getItem("services");

    return savedServices ? JSON.parse(savedServices) : [];
  });

  const [input, setInput] = useState("");
  const [category, setCategory] = useState("");
  const [serviceId, setServiceId] = useState(null);

  const totalServices = services.length;
  const totalCategories = new Set(services.map((service) => service.category));
  const categoryCount = totalCategories.size;

  useEffect(() => {
    localStorage.setItem("services", JSON.stringify(services));
  }, [services]);

  function submitHandler(e) {
    e.preventDefault();

    const trimmedService = input.trim();
    const trimmedCategory = category.trim();
    if (!trimmedService || !trimmedCategory) return;

    if (serviceId) {
      setServices((prev) =>
        prev.map((service) =>
          service.id === serviceId
            ? {
                ...service,
                service: trimmedService,
                category: trimmedCategory,
              }
            : service,
        ),
      );
    } else {
      const newService = {
        id: Date.now(),
        service: trimmedService,
        category: trimmedCategory,
      };

      setServices((prev) => [...prev, newService]);
    }
    setInput("");
    setCategory("");
    setServiceId(null);
  }

  function deleteHandler(id) {
    setServices((prev) => prev.filter((service) => service.id !== id));
  }

  function editHandler(service) {
    setInput(service.service);
    setCategory(service.category);
    setServiceId(service.id);
  }

  return (
    <main>
      <header className="flex flex-row justify-between w-full bg-[#15213A] text-white p-4">
        <div className="flex justify-center items-center gap-4">
          <CalendarCheck size={26} className="text-blue-300" />
          <h3
            className="text-lg font-semibold
    "
          >
            Service Booking
          </h3>
        </div>
        <p>Dashboard</p>
      </header>
      <h1 className="text-2xl font-bold text-left p-4">Manage Services</h1>
      <div className="flex flex-row w-full gap-2 p-4">
        <div className="w-full border border-gray-200 bg-slate-500 p-4 rounded-lg">
          <p className="text-sm text-white">Total Services</p>
          <h3 className="text-white text-xl font-bold">{totalServices}</h3>
        </div>
        <div className="w-full border border-gray-200 bg-slate-500 p-4 rounded-lg">
          <p className="text-sm text-white">Categories</p>
          <h3 className="text-white text-xl font-bold">{categoryCount}</h3>
        </div>
      </div>
      <div>
        <ServiceForm
          input={input}
          setInput={setInput}
          category={category}
          setCategory={setCategory}
          submitHandler={submitHandler}
          serviceId={serviceId}
        />
        <ServiceList
          services={services}
          setServices={setServices}
          deleteHandler={deleteHandler}
          editHandler={editHandler}
        />
      </div>
    </main>
  );
}

export default App;
