import { Pencil, Trash2 } from "lucide-react";

export default function ServiceList({ services, deleteHandler, editHandler }) {
  return (
    <div className="p-4">
      <h3 className="text-lg font-bold">Your Services</h3>
      {services.map((service) => (
        <div
          className="flex justify-between bg-slate-500 p-4 border-slate-200 rounded-lg text-white my-3"
          key={service.id}
        >
          <div>
            <h4 className="text-lg px-2">{service.service}</h4>
            <p className="text-sm px-2">{service.category}</p>
          </div>
          <div className="flex flex-row gap-4 p-4">
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => editHandler(service)}
            >
              <Pencil size={18} />
            </button>
            <button
              className="cursor-pointer"
              type="button"
              onClick={() => deleteHandler(service.id)}
            >
              <Trash2 size={18} className="text-red-500" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
