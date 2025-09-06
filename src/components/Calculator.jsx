import { useState } from "react";

const Calculator = () => {
  const [previous, setPrevious] = useState("");
  const [present, setPresent] = useState("");
  const [totalUnits, setTotalUnits] = useState(null);
  const [unitsPrice, setUnitsPrice] = useState(null);
  const [principal, setPrincipal] = useState(null);
  const [vat, setVat] = useState(null);
  const [totalBill, setTotalBill] = useState(null);

  const serviceFees = 84;

  const calcUnitsPrice = (units) => {
    let cost = 0;
    let remaining = units;

    if (remaining > 0) {
      const slab = Math.min(remaining, 75);
      cost += slab * 5.26;
      remaining -= slab;
    }

    if (remaining > 0) {
      const slab = Math.min(remaining, 125);
      cost += slab * 7.2;
      remaining -= slab;
    }

    if (remaining > 0) {
      const slab = Math.min(remaining, 100);
      cost += slab * 7.59;
      remaining -= slab;
    }

    if (remaining > 0) {
      const slab = Math.min(remaining, 100);
      cost += slab * 8.02;
      remaining -= slab;
    }

    if (remaining > 0) {
      const slab = Math.min(remaining, 200);
      cost += slab * 12.67;
      remaining -= slab;
    }

    if (remaining > 0) {
      cost += remaining * 14.61;
    }

    return cost;
  };

  const handleCalculate = () => {
    if (previous !== "" && present !== "") {
      const units = Number(present) - Number(previous);
      const price = calcUnitsPrice(units);
      const principalAmount = price + serviceFees;
      const vatAmount = principalAmount * 0.05;
      const total = principalAmount + vatAmount;

      setTotalUnits(units);
      setUnitsPrice(price);
      setPrincipal(principalAmount);
      setVat(vatAmount);
      setTotalBill(total);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Bill Calculator</legend>

        <label className="label">Previous Reading NO.</label>
        <input
          type="number"
          className="input"
          placeholder="Number"
          value={previous}
          onChange={(e) => setPrevious(e.target.value)}
        />

        <label className="label">Present Reading NO.</label>
        <input
          type="number"
          className="input"
          placeholder="Number"
          value={present}
          onChange={(e) => setPresent(e.target.value)}
        />

        <button onClick={handleCalculate} className="btn btn-neutral mt-4">
          OK
        </button>

        {totalUnits !== null && (
          <div className="mt-4 text-lg font-semibold space-y-2">
            <p>Total Units: {totalUnits}</p>
            <p>Units Price: {unitsPrice.toFixed(2)} tk</p>
            <p>Service Fees: {serviceFees} tk</p>
            <p>Principal Amount: {principal.toFixed(2)} tk</p>
            <p>VAT (5%): {vat.toFixed(2)} tk</p>
            <hr className="my-2 border-t border-base-300" />
            <p className="text-xl">Total Bill: {totalBill.toFixed(2)} tk</p>
          </div>
        )}
      </fieldset>
    </div>
  );
};

export default Calculator;
