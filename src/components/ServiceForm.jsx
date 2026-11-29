import { Save, Plus } from "lucide-react";

export default function ServiceForm({
  submitHandler,
  input,
  setInput,
  category,
  setCategory,
  serviceId,
}) {
  return (
    <div className="flex flex-col p-4 mx-4 border-gray-200 rounded-lg bg-slate-500 text-white">
      <h2 className="text-xl font-bold">Add New Service</h2>
      <form onSubmit={submitHandler}>
        <label className="block my-2" htmlFor="service-name">
          Service Name
        </label>
        <input
          className="w-full border border-gray-400 rounded-lg p-2 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200/40"
          id="service-name"
          type="text"
          value={input}
          placeholder="e.g. Website Design"
          onChange={(e) => setInput(e.target.value)}
        />
        <label className="block my-2" htmlFor="service-category">
          Category
        </label>
        <select
          id="service-category"
          className="w-full border border-gray-400 rounded-lg p-3 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200/40"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option className="text-slate-500" value="">
            Select category
          </option>
          <option className="text-slate-500" value="Development">
            Development
          </option>
          <option className="text-slate-500" value="Cleaning">
            Cleaning
          </option>
          <option className="text-slate-500" value="Repair">
            Repair
          </option>
        </select>
        <button
          className="w-full bg-blue-500 p-4 my-3 border border-blue-500 rounded-lg text-lg font-bold"
          type="submit"
        >
          {serviceId ? (
            <div className="flex flex-row justify-center gap-3">
              <Save className="mt-1" size={20} /> Update Service
            </div>
          ) : (
            <div className="flex flex-row justify-center gap-3">
              <Plus className="mt-1" size={20} /> Add Service
            </div>
          )}
        </button>
      </form>
    </div>
  );
}
