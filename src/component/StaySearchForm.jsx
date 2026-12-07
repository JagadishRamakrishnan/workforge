import React from "react";
import { ChevronRight, Gem, CircleDollarSign } from "lucide-react";

const StaySearchForm = () => {
  return (
    <form className="w-full mt-4 flex md:flex-row flex-col rounded-xl shadow-xl bg-white">
      <label className="flex-1 flex items-center gap-3 px-5 py-3 cursor-pointer">
        <Gem className="w-6 h-6 text-neutral-500 shrink-0" />
        <span className="min-w-0 text-left">
          <span className="block text-xs text-neutral-400">Jewellery type</span>
          <select
            aria-label="Jewellery type"
            className="w-full font-semibold bg-transparent outline-none cursor-pointer"
          >
            <option>Diamond Rings</option>
            <option>Gold Necklaces</option>
            <option>Earrings</option>
            <option>Bridal Sets</option>
          </select>
        </span>
      </label>

      <div className="self-center border-r border-slate-200 h-8 hidden md:block"></div>
      <div className="border border-slate-200 w-full self-center md:hidden"></div>

      <label className="flex-1 flex items-center gap-3 px-5 py-3 cursor-pointer">
        <CircleDollarSign className="w-6 h-6 text-neutral-500 shrink-0" />
        <span className="min-w-0 text-left">
          <span className="block text-xs text-neutral-400">Budget</span>
          <select
            aria-label="Jewellery budget"
            className="w-full font-semibold bg-transparent outline-none cursor-pointer"
          >
            <option>All budgets</option>
            <option>Under 50,000</option>
            <option>50,000 - 1,00,000</option>
            <option>Above 1,00,000</option>
          </select>
        </span>
      </label>

      <button
        className="my-auto mr-2 py-4 px-4 md:flex justify-center items-center rounded-full bg-[#eea159] hidden"
        type="button"
      >
        <ChevronRight />
      </button>

      <button
        className="m-2 py-3 px-5 rounded-full bg-[#eea159] text-sm font-semibold md:hidden"
        type="button"
      >
        Explore Jewellery
      </button>
    </form>
  );
};

export default StaySearchForm;
