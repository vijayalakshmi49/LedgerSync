import { useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

export default function Home() {
  const [internalFile, setInternalFile] = useState(null);
  const [gatewayFile, setGatewayFile] = useState(null);

  const [result, setResult] = useState({
    matched: [],
    amount_mismatch: [],
    missing_in_gateway: [],
  });

  async function uploadInternal() {
    if (!internalFile) {
      alert("Please select Internal CSV");
      return;
    }

    const formData = new FormData();
    formData.append("file", internalFile);

    try {
      const res = await axios.post(
        `${API}/api/v1/upload/internal`,
        formData
      );

      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.detail || err.message);
    }
  }

  async function uploadGateway() {
    if (!gatewayFile) {
      alert("Please select Gateway CSV");
      return;
    }

    const formData = new FormData();
    formData.append("file", gatewayFile);

    try {
      const res = await axios.post(
        `${API}/api/v1/upload/gateway`,
        formData
      );

      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.detail || err.message);
    }
  }

  async function reconcile() {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/v1/reconcile",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      console.log("RECONCILIATION RESULT:", data);

      setResult({
        matched: data.matched || [],
        amount_mismatch: data.amount_mismatch || [],
        missing_in_gateway: data.missing_in_gateway || [],
      });
    } catch (error) {
      console.error("RECONCILIATION ERROR:", error);
      alert("Reconciliation failed: " + error.message);
    }
  }

  const totalIssues =
    result.amount_mismatch.length +
    result.missing_in_gateway.length;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f1f5f9",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#0f172a",
      }}
    >

      {/* HEADER */}

      <div
        style={{
          background: "#0f172a",
          padding: "28px 50px",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "30px",
              letterSpacing: "0.5px",
            }}
          >
            LedgerSync
          </h1>

          <p
            style={{
              margin: "6px 0 0",
              color: "#94a3b8",
              fontSize: "14px",
            }}
          >
            Financial Reconciliation & Anomaly Detection
          </p>
        </div>

        <div
          style={{
            background: "#14532d",
            color: "#bbf7d0",
            padding: "9px 17px",
            borderRadius: "20px",
            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          ● System Online
        </div>
      </div>

      {/* MAIN CONTAINER */}

      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          padding: "45px 25px",
        }}
      >

        {/* TITLE */}

        <div style={{ marginBottom: "35px" }}>
          <h2
            style={{
              fontSize: "32px",
              margin: "0 0 8px",
            }}
          >
            Reconciliation Dashboard
          </h2>

          <p
            style={{
              margin: 0,
              color: "#64748b",
              fontSize: "15px",
            }}
          >
            Upload transaction files and compare financial records
            automatically.
          </p>
        </div>

        {/* UPLOAD CARDS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "25px",
          }}
        >

          {/* INTERNAL */}

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "16px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 8px 25px rgba(15,23,42,0.07)",
            }}
          >
            <div
              style={{
                color: "#2563eb",
                fontSize: "12px",
                fontWeight: "700",
                letterSpacing: "1px",
              }}
            >
              STEP 01
            </div>

            <h2
              style={{
                margin: "10px 0",
                fontSize: "22px",
              }}
            >
              Internal Transactions
            </h2>

            <p
              style={{
                color: "#64748b",
                fontSize: "14px",
                lineHeight: "1.6",
              }}
            >
              Upload your internal financial transaction
              records for reconciliation.
            </p>

            <div
              style={{
                background: "#f8fafc",
                padding: "15px",
                borderRadius: "10px",
                margin: "20px 0",
                border: "1px dashed #cbd5e1",
              }}
            >
              <input
                type="file"
                accept=".csv"
                onChange={(e) =>
                  setInternalFile(e.target.files[0])
                }
                style={{
                  width: "100%",
                }}
              />
            </div>

            {internalFile && (
              <div
                style={{
                  background: "#eff6ff",
                  color: "#1d4ed8",
                  padding: "10px",
                  borderRadius: "8px",
                  fontSize: "13px",
                  marginBottom: "15px",
                }}
              >
                Selected: {internalFile.name}
              </div>
            )}

            <button
              onClick={uploadInternal}
              style={{
                width: "100%",
                padding: "13px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "9px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Upload Internal CSV
            </button>
          </div>

          {/* GATEWAY */}

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "16px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 8px 25px rgba(15,23,42,0.07)",
            }}
          >
            <div
              style={{
                color: "#16a34a",
                fontSize: "12px",
                fontWeight: "700",
                letterSpacing: "1px",
              }}
            >
              STEP 02
            </div>

            <h2
              style={{
                margin: "10px 0",
                fontSize: "22px",
              }}
            >
              Gateway Transactions
            </h2>

            <p
              style={{
                color: "#64748b",
                fontSize: "14px",
                lineHeight: "1.6",
              }}
            >
              Upload payment gateway transaction records
              for comparison.
            </p>

            <div
              style={{
                background: "#f8fafc",
                padding: "15px",
                borderRadius: "10px",
                margin: "20px 0",
                border: "1px dashed #cbd5e1",
              }}
            >
              <input
                type="file"
                accept=".csv"
                onChange={(e) =>
                  setGatewayFile(e.target.files[0])
                }
                style={{
                  width: "100%",
                }}
              />
            </div>

            {gatewayFile && (
              <div
                style={{
                  background: "#f0fdf4",
                  color: "#15803d",
                  padding: "10px",
                  borderRadius: "8px",
                  fontSize: "13px",
                  marginBottom: "15px",
                }}
              >
                Selected: {gatewayFile.name}
              </div>
            )}

            <button
              onClick={uploadGateway}
              style={{
                width: "100%",
                padding: "13px",
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "9px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Upload Gateway CSV
            </button>
          </div>
        </div>

        {/* RECONCILIATION BUTTON */}

        <div
          style={{
            textAlign: "center",
            margin: "40px 0",
          }}
        >
          <button
            onClick={reconcile}
            style={{
              padding: "15px 45px",
              background: "#0f172a",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: "0 8px 20px rgba(15,23,42,0.2)",
            }}
          >
            Run Reconciliation
          </button>
        </div>

        {/* SUMMARY */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "35px",
          }}
        >

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "14px",
              border: "1px solid #e2e8f0",
            }}
          >
            <p style={{ color: "#64748b", margin: 0 }}>
              Matched Transactions
            </p>

            <h2
              style={{
                color: "#16a34a",
                fontSize: "38px",
                margin: "8px 0",
              }}
            >
              {result.matched.length}
            </h2>

            <small style={{ color: "#64748b" }}>
              Successfully matched
            </small>
          </div>

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "14px",
              border: "1px solid #e2e8f0",
            }}
          >
            <p style={{ color: "#64748b", margin: 0 }}>
              Amount Mismatch
            </p>

            <h2
              style={{
                color: "#d97706",
                fontSize: "38px",
                margin: "8px 0",
              }}
            >
              {result.amount_mismatch.length}
            </h2>

            <small style={{ color: "#64748b" }}>
              Requires review
            </small>
          </div>

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "14px",
              border: "1px solid #e2e8f0",
            }}
          >
            <p style={{ color: "#64748b", margin: 0 }}>
              Missing In Gateway
            </p>

            <h2
              style={{
                color: "#dc2626",
                fontSize: "38px",
                margin: "8px 0",
              }}
            >
              {result.missing_in_gateway.length}
            </h2>

            <small style={{ color: "#64748b" }}>
              Not found in gateway
            </small>
          </div>

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "14px",
              border: "1px solid #e2e8f0",
            }}
          >
            <p style={{ color: "#64748b", margin: 0 }}>
              Total Issues
            </p>

            <h2
              style={{
                color: "#7c3aed",
                fontSize: "38px",
                margin: "8px 0",
              }}
            >
              {totalIssues}
            </h2>

            <small style={{ color: "#64748b" }}>
              Requires attention
            </small>
          </div>
        </div>

        {/* RESULTS */}

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 8px 25px rgba(15,23,42,0.06)",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "24px",
            }}
          >
            Reconciliation Results
          </h2>

          <p
            style={{
              color: "#64748b",
              fontSize: "14px",
              marginBottom: "25px",
            }}
          >
            Transaction-level reconciliation summary
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >

            {/* MATCHED */}

            <div
              style={{
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <h3 style={{ color: "#15803d" }}>
                Matched ({result.matched.length})
              </h3>

              <ul style={{ paddingLeft: "20px" }}>
                {result.matched.map((txn) => (
                  <li key={txn} style={{ marginBottom: "8px" }}>
                    {txn}
                  </li>
                ))}
              </ul>
            </div>

            {/* MISMATCH */}

            <div
              style={{
                background: "#fffbeb",
                border: "1px solid #fde68a",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <h3 style={{ color: "#b45309" }}>
                Amount Mismatch (
                {result.amount_mismatch.length})
              </h3>

              <ul style={{ paddingLeft: "20px" }}>
                {result.amount_mismatch.map((txn) => (
                  <li key={txn} style={{ marginBottom: "8px" }}>
                    {txn}
                  </li>
                ))}
              </ul>
            </div>

            {/* MISSING */}

            <div
              style={{
                background: "#fef2f2",
                border: "1px solid #fecaca",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <h3 style={{ color: "#b91c1c" }}>
                Missing In Gateway (
                {result.missing_in_gateway.length})
              </h3>

              <ul style={{ paddingLeft: "20px" }}>
                {result.missing_in_gateway.map((txn) => (
                  <li key={txn} style={{ marginBottom: "8px" }}>
                    {txn}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* FOOTER */}

        <div
          style={{
            textAlign: "center",
            padding: "30px 0 10px",
            color: "#94a3b8",
            fontSize: "13px",
          }}
        >
          LedgerSync • Automated Financial Reconciliation
        </div>

      </div>
    </div>
  );
}