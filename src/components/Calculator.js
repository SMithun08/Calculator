/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion,AnimatePresence } from "framer-motion";
import data from "../data/pricebook.json"; // Import your JSON file

export default function Calculator() {
  const [region, setRegion] = useState("");
  const [country, setCountry] = useState("");
  const [service, setService] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [backfillOption, setBackfillOption] = useState("");
  const [showResult, setShowResult] = useState(false); // for networkOperationsLevels

  // Create a mapping for human-readable category names
  const categoryLabels = {
    networkOperationsLevels: "Network Operations Levels",
    fullDayVisit: "Full Day Visit",
    halfDayVisits: "Half Day Visit",
    dispatchTicket: "Dispatch Ticket",
    dispatchPricing: "Dispatch Pricing",
    shortTerm: "Short Term",
    longTerm: "Long Term",
  };

  // Get the list of country names for the selected region
  const countries = region
    ? data.find((d) => d.region === region)?.countries.map((c) => c.country)
    : [];

  // Get the selected region object
  const selectedRegion = data.find((d) => d.region === region);

  // Find the selected country's data
  const selectedCountryData =
    selectedRegion?.countries.find((c) => c.country === country) || null;

  // Get categories dynamically + add networkOperationsLevels
  const availableCategories = selectedCountryData
    ? [
        "networkOperationsLevels",
        ...Object.keys(selectedCountryData).filter(
          (key) =>
            key !== "country" &&
            key !== "L1" &&
            key !== "L2" &&
            key !== "L3" &&
            key !== "L4" &&
            key !== "L5" &&
            key !== "supplier" &&
            key !== "currency" &&
            key !== "paymentTerms" &&
            key !== "serviceLevels"
        ),
      ]
    : ["networkOperationsLevels"];

  // Get the service levels dynamically
  const getServiceLevels = () => {
    if (selectedCategory === "networkOperationsLevels") {
      return ["L1", "L2", "L3", "L4", "L5"];
    }

    if (!selectedCountryData || !selectedCategory) return [];

    const serviceLevelsData = selectedCountryData[selectedCategory];
    if (!serviceLevelsData || !serviceLevelsData.length) return [];

    if (
      selectedCategory === "dispatchTicket" ||
      selectedCategory === "dispatchPricing"
    ) {
      return Object.keys(serviceLevelsData[0]);
    }

    return Object.keys(serviceLevelsData[0]).filter((key) =>
      key.startsWith("L")
    );
  };

  // Calculate price
  const getPrice = (level, category) => {
    if (category === "networkOperationsLevels") {
      const levelData = selectedCountryData?.[level]?.[0];
      if (!levelData) return null;
      return backfillOption ? levelData[backfillOption] : null;
    }

    if (!selectedCountryData) return null;

    const categoryData = selectedCountryData[category];
    if (!categoryData) return null;

    return categoryData[0]?.[level] || null;
  };

  return (
    <div className="pb-10">
      <h1 className="text-2xl md:text-4xl font-bold text-center text-blue-800 mt-8">
        Calculator App
      </h1>
      <p className="text-center text-gray-500 mt-2 text-sm md:text-base">
        Calculate your service costs based on the Pricebook.
      </p>

      <div className="mt-6 flex items-center justify-center px-4 pb-10">
        <div className="w-full max-w-7xl bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Form Fields */}
            <div>
              <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Select Service Details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Region
                  </label>
                  <select
                    value={region}
                    onChange={(e) => {
                      setRegion(e.target.value);
                      setCountry("");
                      setService("");
                      setSelectedCategory("");
                      setBackfillOption("");
                      setShowResult(false);
                    }}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm md:text-base focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Region</option>
                    {[...new Set(data.map((d) => d.region))].map((reg) => (
                      <option key={reg} value={reg}>
                        {reg}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Country
                  </label>
                  <select
                    value={country}
                    onChange={(e) => {
                      setCountry(e.target.value);
                      setShowResult(false);
                    }}
                    disabled={!region}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm md:text-base focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Country</option>
                    {countries.map((cty) => (
                      <option key={cty} value={cty}>
                        {cty}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setService("");
                      setBackfillOption("");
                      setShowResult(false);
                    }}
                    disabled={!country}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm md:text-base focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Category</option>
                    {availableCategories.map((category) => (
                      <option key={category} value={category}>
                        {categoryLabels[category] || category}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Service Level
                  </label>
                  <select
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      setShowResult(false);
                    }}
                    disabled={!selectedCategory}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm md:text-base focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Service Level</option>
                    {getServiceLevels().map((sl) => (
                      <option key={sl} value={sl}>
                        {sl}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Network Operations Role Levels Backfill Options */}
                <AnimatePresence>
                  {selectedCategory === "networkOperationsLevels" && service && (
                    <motion.div
                      layout
                      className="mt-4"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4 }}
                    >
                      <p className="block text-sm font-medium text-gray-600 mb-3">Backfill Option:</p>
                      <div className="flex gap-6 justify-start">
                        <motion.label
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center cursor-pointer"
                        >
                          <input
                            type="radio"
                            value="withBackfill"
                            checked={backfillOption === "withBackfill"}
                            onChange={(e) => {
                              setBackfillOption(e.target.value);
                              setShowResult(false);
                            }}
                            className="mr-2"
                          />
                          With Backfill
                        </motion.label>

                        <motion.label
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center cursor-pointer"
                        >
                          <input
                            type="radio"
                            value="withoutBackfill"
                            checked={backfillOption === "withoutBackfill"}
                            onChange={(e) => {
                              setBackfillOption(e.target.value);
                              setShowResult(false);
                            }}
                            className="mr-2"
                          />
                          Without Backfill
                        </motion.label>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Column - Results Box */}
            <div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Result
              </h3>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 min-h-[300px]">
                <AnimatePresence>
                  {showResult ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.5 }}
                      className="space-y-3"
                    >
                      <div className="flex justify-between">
                        <span className="font-semibold">Supplier:</span>
                        <span>{selectedCountryData?.supplier || "-"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Currency:</span>
                        <span>{selectedCountryData?.currency || "-"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Payment Terms:</span>
                        <span>{selectedCountryData?.paymentTerms || "-"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Service Level:</span>
                        <span>{service || "-"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Price:</span>
                        <span>{selectedCategory && service
                          ? `${getPrice(service, selectedCategory) || "-"} USD`
                          : "- USD"}</span>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="text-center text-gray-400 mt-20">
                      <p>Results will appear here after calculation</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Bottom Buttons */}
          <div className="mt-8 flex gap-4 justify-center">
            <button
              onClick={() => setShowResult(true)}
              disabled={
                !service ||
                (selectedCategory === "networkOperationsLevels" &&
                  !backfillOption)
              }
              className="bg-blue-600 text-white px-8 py-2 rounded-lg shadow hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Calculate
            </button>
            <button
              onClick={() => {
                setRegion("");
                setCountry("");
                setService("");
                setSelectedCategory("");
                setBackfillOption("");
                setShowResult(false);
              }}
              className="bg-gray-500 text-white px-8 py-2 rounded-lg shadow hover:bg-gray-600"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}