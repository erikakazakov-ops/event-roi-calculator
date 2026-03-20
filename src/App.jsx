import React, { useMemo, useState } from "react";

export default function App() {
  const [ticketRevenue, setTicketRevenue] = useState("");
  const [sponsorRevenue, setSponsorRevenue] = useState("");
  const [totalEventCost, setTotalEventCost] = useState("");

  const parseValue = (value) => {
    if (value === "") return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  };

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 2,
    }).format(value);

  const formatPercent = (value) => `${value.toFixed(1)}%`;

  const result = useMemo(() => {
    const ticket = parseValue(ticketRevenue);
    const sponsor = parseValue(sponsorRevenue);
    const cost = parseValue(totalEventCost);

    const hasAllInputs = ticket !== null && sponsor !== null && cost !== null;

    if (!hasAllInputs) {
      return {
        hasAllInputs: false,
        totalRevenue: null,
        profit: null,
        roi: null,
        isNegative: false,
        costIsZero: false,
      };
    }

    const totalRevenue = ticket + sponsor;
    const profit = totalRevenue - cost;
    const roi = cost === 0 ? null : (profit / cost) * 100;

    return {
      hasAllInputs: true,
      totalRevenue,
      profit,
      roi,
      isNegative: profit < 0,
      costIsZero: cost === 0,
    };
  }, [ticketRevenue, sponsorRevenue, totalEventCost]);

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f8fafc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      color: "#0f172a",
    },
    card: {
      width: "100%",
      maxWidth: "440px",
      background: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "24px",
      boxShadow: "0 8px 30px rgba(15, 23, 42, 0.06)",
      padding: "28px",
    },
    title: {
      margin: 0,
      fontSize: "28px",
      lineHeight: 1.2,
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    description: {
      marginTop: "10px",
      marginBottom: "24px",
      fontSize: "14px",
      lineHeight: 1.6,
      color: "#475569",
    },
    fieldGroup: {
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      marginBottom: "24px",
    },
    field: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    label: {
      fontSize: "14px",
      fontWeight: 600,
      color: "#334155",
    },
    input: {
      height: "46px",
      borderRadius: "14px",
      border: "1px solid #cbd5e1",
      padding: "0 14px",
      fontSize: "15px",
      outline: "none",
      background: "#ffffff",
      color: "#0f172a",
    },
    resultBox: {
      background: "#f8fafc",
      border: "1px solid #e2e8f0",
      borderRadius: "18px",
      padding: "20px",
    },
    eyebrow: {
      margin: 0,
      fontSize: "12px",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "#64748b",
      fontWeight: 700,
    },
    profit: {
      marginTop: "10px",
      marginBottom: "18px",
      fontSize: "38px",
      lineHeight: 1.1,
      fontWeight: 700,
      letterSpacing: "-0.03em",
    },
    row: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "16px",
      paddingTop: "14px",
      marginTop: "14px",
      borderTop: "1px solid #e2e8f0",
      fontSize: "15px",
    },
    muted: {
      color: "#475569",
    },
    strong: {
      fontWeight: 600,
      color: "#0f172a",
    },
    warning: {
      marginTop: "16px",
      borderRadius: "16px",
      border: "1px solid #fde68a",
      background: "#fffbeb",
      color: "#92400e",
      padding: "12px 14px",
      fontSize: "14px",
      lineHeight: 1.5,
    },
    note: {
      marginTop: "16px",
      borderRadius: "16px",
      border: "1px solid #e2e8f0",
      background: "#f1f5f9",
      color: "#475569",
      padding: "12px 14px",
      fontSize: "14px",
      lineHeight: 1.5,
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Event ROI Calculator</h1>
        <p style={styles.description}>
          Calculate event profit and ROI from ticket revenue, sponsor revenue, and total event cost.
        </p>

        <div style={styles.fieldGroup}>
          <div style={styles.field}>
            <label htmlFor="ticketRevenue" style={styles.label}>Ticket revenue</label>
            <input
              id="ticketRevenue"
              type="number"
              min="0"
              step="0.01"
              placeholder="Enter amount"
              value={ticketRevenue}
              onChange={(e) => setTicketRevenue(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="sponsorRevenue" style={styles.label}>Sponsor revenue</label>
            <input
              id="sponsorRevenue"
              type="number"
              min="0"
              step="0.01"
              placeholder="Enter amount"
              value={sponsorRevenue}
              onChange={(e) => setSponsorRevenue(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="totalEventCost" style={styles.label}>Total event cost</label>
            <input
              id="totalEventCost"
              type="number"
              min="0"
              step="0.01"
              placeholder="Enter amount"
              value={totalEventCost}
              onChange={(e) => setTotalEventCost(e.target.value)}
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.resultBox}>
          <p style={styles.eyebrow}>Profit</p>
          <div style={styles.profit}>
            {result.profit !== null ? formatCurrency(result.profit) : "—"}
          </div>

          <div style={styles.row}>
            <span style={styles.muted}>ROI</span>
            <span style={styles.strong}>{result.roi !== null ? formatPercent(result.roi) : "—"}</span>
          </div>

          <div style={styles.row}>
            <span style={styles.muted}>Total revenue</span>
            <span style={styles.strong}>
              {result.totalRevenue !== null ? formatCurrency(result.totalRevenue) : "—"}
            </span>
          </div>
        </div>

        {result.isNegative && (
          <div style={styles.warning}>Warning: this event is losing money.</div>
        )}

        {result.costIsZero && (
          <div style={styles.note}>ROI cannot be calculated when total event cost is 0.</div>
        )}
      </div>
    </div>
  );
}
