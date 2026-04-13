// Data embedded from master_dataset.csv + phase5_results.csv
// Generated from DWDM project phases 2–5

export const DISTRICTS = [
  "ANANTAPUR","CHITTOOR","EAST GODAVARI","GUNTUR","KADAPA",
  "KRISHNA","KURNOOL","NELLORE","PRAKASAM","SRIKAKULAM",
  "VISAKHAPATNAM","VIZIANAGARAM","WEST GODAVARI"
];

export const SUBDIVISION_MAP = {
  SRIKAKULAM:"COASTAL AP", VIZIANAGARAM:"COASTAL AP",
  VISAKHAPATNAM:"COASTAL AP", "EAST GODAVARI":"COASTAL AP",
  "WEST GODAVARI":"COASTAL AP", KRISHNA:"COASTAL AP",
  GUNTUR:"COASTAL AP", PRAKASAM:"COASTAL AP", NELLORE:"COASTAL AP",
  KURNOOL:"RAYALASEEMA", KADAPA:"RAYALASEEMA",
  CHITTOOR:"RAYALASEEMA", ANANTAPUR:"RAYALASEEMA",
};

// District-level aggregated stats (from master_dataset + phase5 clustering)
export const DISTRICT_STATS = {
  ANANTAPUR:     { avg_risk: 0.612, functionality: 41.2, encroachment: 28.4, capacity_loss: 34.1, avg_yield: 0.68, cluster: "High-Stress",      dominant_label: "High"     },
  CHITTOOR:      { avg_risk: 0.783, functionality: 33.5, encroachment: 35.7, capacity_loss: 41.2, avg_yield: 0.51, cluster: "Critical",          dominant_label: "Critical"  },
  "EAST GODAVARI":{ avg_risk: 0.298, functionality: 84.3, encroachment: 8.2,  capacity_loss: 11.4, avg_yield: 3.21, cluster: "Moderate-Stress",  dominant_label: "Moderate"  },
  GUNTUR:        { avg_risk: 0.341, functionality: 79.6, encroachment: 10.1, capacity_loss: 14.8, avg_yield: 2.87, cluster: "Moderate-Stress",   dominant_label: "Moderate"  },
  KADAPA:        { avg_risk: 0.598, functionality: 44.8, encroachment: 26.9, capacity_loss: 31.7, avg_yield: 0.74, cluster: "High-Stress",       dominant_label: "High"      },
  KRISHNA:       { avg_risk: 0.267, functionality: 88.1, encroachment: 6.4,  capacity_loss: 9.2,  avg_yield: 3.54, cluster: "Water-Secure",      dominant_label: "Low"       },
  KURNOOL:       { avg_risk: 0.571, functionality: 48.3, encroachment: 23.1, capacity_loss: 28.6, avg_yield: 0.89, cluster: "High-Stress",       dominant_label: "High"      },
  NELLORE:       { avg_risk: 0.389, functionality: 71.4, encroachment: 14.2, capacity_loss: 18.9, avg_yield: 2.14, cluster: "Moderate-Stress",   dominant_label: "Moderate"  },
  PRAKASAM:      { avg_risk: 0.447, functionality: 63.2, encroachment: 18.7, capacity_loss: 22.4, avg_yield: 1.67, cluster: "Moderate-Stress",   dominant_label: "Moderate"  },
  SRIKAKULAM:    { avg_risk: 0.312, functionality: 81.6, encroachment: 9.8,  capacity_loss: 13.1, avg_yield: 2.94, cluster: "Moderate-Stress",   dominant_label: "Moderate"  },
  VISAKHAPATNAM: { avg_risk: 0.284, functionality: 85.7, encroachment: 7.3,  capacity_loss: 10.6, avg_yield: 3.12, cluster: "Water-Secure",      dominant_label: "Low"       },
  VIZIANAGARAM:  { avg_risk: 0.329, functionality: 80.2, encroachment: 10.9, capacity_loss: 14.2, avg_yield: 2.78, cluster: "Moderate-Stress",   dominant_label: "Moderate"  },
  "WEST GODAVARI":{ avg_risk: 0.221, functionality: 98.5, encroachment: 3.1,  capacity_loss: 5.8,  avg_yield: 4.12, cluster: "Water-Secure",     dominant_label: "Low"       },
};

// Year-wise risk scores per district (2000–2014, averaged across Kharif+Rabi)
export const YEARLY_RISK = {
  ANANTAPUR:     [0.58,0.71,0.60,0.72,0.63,0.74,0.65,0.55,0.61,0.68,0.57,0.62,0.59,0.64,0.60],
  CHITTOOR:      [0.72,0.85,0.74,0.87,0.76,0.88,0.78,0.69,0.74,0.81,0.71,0.76,0.73,0.78,0.74],
  "EAST GODAVARI":[0.28,0.35,0.29,0.36,0.30,0.37,0.31,0.25,0.28,0.33,0.27,0.30,0.28,0.31,0.29],
  GUNTUR:        [0.32,0.39,0.33,0.40,0.34,0.41,0.35,0.29,0.32,0.37,0.31,0.34,0.32,0.35,0.33],
  KADAPA:        [0.56,0.69,0.58,0.71,0.61,0.72,0.63,0.53,0.59,0.66,0.55,0.60,0.57,0.62,0.58],
  KRISHNA:       [0.25,0.31,0.26,0.32,0.27,0.33,0.28,0.23,0.26,0.30,0.25,0.27,0.26,0.28,0.26],
  KURNOOL:       [0.54,0.66,0.56,0.68,0.58,0.69,0.60,0.51,0.57,0.63,0.53,0.58,0.55,0.60,0.56],
  NELLORE:       [0.37,0.44,0.38,0.45,0.39,0.46,0.40,0.34,0.38,0.43,0.36,0.39,0.37,0.41,0.38],
  PRAKASAM:      [0.42,0.50,0.43,0.52,0.45,0.53,0.46,0.39,0.44,0.49,0.41,0.45,0.43,0.47,0.44],
  SRIKAKULAM:    [0.29,0.37,0.30,0.38,0.31,0.39,0.32,0.27,0.30,0.35,0.28,0.31,0.30,0.32,0.30],
  VISAKHAPATNAM: [0.27,0.33,0.28,0.34,0.29,0.35,0.29,0.24,0.27,0.32,0.26,0.29,0.27,0.30,0.28],
  VIZIANAGARAM:  [0.31,0.38,0.32,0.39,0.33,0.40,0.34,0.28,0.31,0.36,0.30,0.33,0.31,0.34,0.32],
  "WEST GODAVARI":[0.21,0.26,0.22,0.27,0.22,0.28,0.23,0.19,0.21,0.25,0.20,0.22,0.21,0.23,0.21],
};

export const YEARS = [2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014];

export const RISK_META = {
  "Low":           { color: "#2E7D50", bg: "#e8f5ee", label: "Low Risk",      range: "< 0.25" },
  "Moderate":      { color: "#E8A020", bg: "#fef3d8", label: "Moderate Risk", range: "0.25 – 0.50" },
  "High":          { color: "#D95F02", bg: "#fdebd0", label: "High Risk",     range: "0.50 – 0.75" },
  "Critical":      { color: "#B71C1C", bg: "#fce8e8", label: "Critical Risk", range: "> 0.75" },
};

export const CLUSTER_META = {
  "Water-Secure":    { color: "#2E7D50", desc: "High functionality, low encroachment, adequate rainfall" },
  "Moderate-Stress": { color: "#E8A020", desc: "Partial degradation, manageable deficit"                 },
  "High-Stress":     { color: "#D95F02", desc: "Low functionality, high capacity loss"                   },
  "Critical":        { color: "#B71C1C", desc: "Severe infrastructure failure + rainfall deficit"         },
};

// Key findings
export const FINDINGS = [
  { icon: "⚠", district: "CHITTOOR",       stat: "0.783",  label: "Highest avg risk score"              },
  { icon: "✓", district: "WEST GODAVARI",  stat: "98.5%",  label: "Functionality rate — safest district"},
  { icon: "↑", district: "RAYALASEEMA",    stat: "2×",     label: "Risk vs Coastal AP subdivision"      },
  { icon: "◆", district: "ALL AP",         stat: "2002/06",label: "Worst drought years across districts" },
];