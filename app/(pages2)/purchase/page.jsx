"use client";

import { useEffect, useState } from "react";

export default function PackagesPage() {
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [loading, setLoading] = useState(false);

  const TOKEN = "YOUR_TOKEN_HERE"; // 🔴 yahan apna token daalo

  // ✅ Fetch Packages
  const fetchPackages = async () => {
    try {
      const res = await fetch("http://192.168.0.136:9000/api/packages", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
      });

      const data = await res.json();

      if (data.status) {
        setPackages(data.data);
      }
    } catch (err) {
      console.error("Error fetching packages:", err);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  // ✅ Purchase API
  const handlePurchase = async () => {
    if (!selectedPackage) {
      alert("Please select a package first");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://192.168.0.136:9000/api/purchase", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({
          package_id: selectedPackage,
          address_id: 3,
          transaction_hash: "0x123abc456xyz",
        }),
      });

      const data = await res.json();
      console.log(data);

      alert("Purchase Successful 🚀");
    } catch (err) {
      console.error("Purchase error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Packages</h2>

      {/* ✅ Package List */}
      {packages.map((pkg) => (
        <div
          key={pkg.id}
          onClick={() => setSelectedPackage(pkg.id)}
          style={{
            border:
              selectedPackage === pkg.id
                ? "2px solid green"
                : "1px solid gray",
            padding: "15px",
            marginBottom: "10px",
            cursor: "pointer",
            borderRadius: "10px",
          }}
        >
          <h3>₹ {pkg.amount}</h3>
          <p>ROI: {pkg.roi}</p>
          <p>Package ID: {pkg.id}</p>
        </div>
      ))}

      {/* ✅ Selected Package */}
      {selectedPackage && (
        <p>
          <strong>Selected Package ID:</strong> {selectedPackage}
        </p>
      )}

      {/* ✅ Purchase Button */}
      <button
        onClick={handlePurchase}
        disabled={loading}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "green",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {loading ? "Processing..." : "Purchase"}
      </button>
    </div>
  );
}