# EcoTrail: Coal Mine Carbon Footprint Tracking & Carbon Neutrality Platform

Developed for **Smart India Hackathon 2024** (Problem Statement ID: **SIH1644**)  
**Organized by:** Central Mine Planning & Design Institute (CMPDI), Ministry of Coal, Government of India  

---

## 📌 Problem Statement
The Indian coal mining sector is a major contributor to greenhouse gas (GHG) emissions. Standard operations, including coal extraction, processing, and transportation, generate substantial amounts of CO₂ and methane ($CH_4$). To move towards India's national goal of Net Zero, coal mines must systematically quantify their emissions, identify existing ecological carbon sinks (such as reclamation forests), and perform a gap analysis. Currently, there is a lack of localized, digital platforms that can perform automated carbon accounting, forecast emission trends, and propose optimal pathways (such as renewable energy transitions and afforestation offsets) to achieve carbon neutrality.

---

## 💡 The Solution: EcoTrail
**EcoTrail** is an interactive, cloud-ready web application designed specifically for Indian coal mines to quantify their activity-wise carbon footprint and map out realistic pathways to carbon neutrality.

Through an intuitive dashboard interface, EcoTrail allows mine operators to:
1. **Quantify Emissions:** Real-time and log-based calculations of carbon emissions across multiple stages of mining operations (extraction, machinery operation, and transportation).
2. **Assess Carbon Sinks:** Calculate the carbon absorption capacity of afforestation, vegetation cover, and reclaimed land within or surrounding the mine leasing areas.
3. **Conduct Gap Analysis:** Directly compare gross carbon emissions with total carbon sink absorption to determine the net environmental impact.
4. **Model Neutrality Pathways:** Provide interactive simulations to evaluate the impact of clean technologies, methane capture, switching to electric mining vehicles (EVs), installing solar power plants, and calculating potential carbon credits.

---

## 🛠️ Tech Stack
EcoTrail is built with a modern, high-performance web development stack:
* **Framework:** Next.js 14 (App Router) — for robust server-side rendering, routing, and fast load times.
* **Programming Language:** TypeScript — for type safety and clean, scalable code.
* **Styling & UI Components:** Tailwind CSS, Framer Motion (smooth, interactive micro-animations), and shadcn/ui.
* **Data Visualization:** Recharts — for dynamic, interactive, and responsive charts displaying emission trends and source breakdowns.
* **Icons:** Tabler Icons & Lucide Icons.

---

## 📐 Mathematical Models & Architecture
EcoTrail translates operational data into environmental metrics using standardized mathematical models:

### 1. Coal Extraction Emissions
Emissions from mining and extracting coal are calculated based on extracted volume and specific emission factors:
$$E_{\text{coal}} = V_{\text{coal}} \times EF_{\text{coal}}$$
* $E_{\text{coal}}$: Total emissions from coal extraction (tons CO₂).
* $V_{\text{coal}}$: Volume of coal extracted (tons).
* $EF_{\text{coal}}$: Emission factor (tons CO₂/ton of coal).

### 2. Mining Equipment & Fleet Emissions
Emissions from heavy machinery (shovels, dumpers, draglines) running on fossil fuels:
$$E_{\text{equip}} = \sum_{i=1}^{n} (H_i \times EF_i)$$
* $H_i$: Hours of operation for equipment $i$.
* $EF_i$: Hourly emission factor (tons CO₂/hour) based on engine capacity and fuel type.

### 3. Carbon Sink Estimation
Estimation of carbon absorbed by afforestation and green belts:
$$C_{\text{sink}} = A_{\text{forest}} \times C_{\text{absorb}}$$
* $A_{\text{forest}}$: Area of forest/reclaimed land (hectares).
* $C_{\text{absorb}}$: Carbon absorption rate (tons CO₂/hectare/year) based on tree species and age.

### 4. Net Carbon Gap Analysis
$$\text{Gap} = E_{\text{total}} - C_{\text{sink}}$$
* A **positive gap** indicates net emissions requiring additional offsets or mitigation.
* A **negative gap** indicates a carbon-negative mine, generating surplus carbon credits.

---

## 🚀 How We Are Building It (Implementation Flow)
1. **Data Ingestion:** Developing ingestion channels for production logs. This includes CSV/JSON uploads for manual operational logs and REST APIs to pull real-time data from automated mining management software.
2. **Analytics Engine:** Implementing the calculations using the equations above to continuously process fuel consumption, coal yield, and active machinery hours.
3. **Interactive Neutrality Planner:** An interactive tool where users can toggle parameters (e.g., *“Convert 30% of transport trucks to EVs”* or *“Install 10MW Solar Plant”*) to visualize the drop in projected emissions.
4. **Alerts & Forecasting System:** Integrating threshold monitors (e.g., notifying operators if methane levels in Sector B exceed safety limits) and plotting future emission paths.

---

## 🌍 The Impacts
* **CMPDI & Ministry Compliance:** Streamlines official green reporting and audit processes.
* **Cost & Fuel Savings:** Pinpoints heavy emission sources, helping operators optimize machine usage and cut down fuel costs.
* **Accelerated Carbon Neutrality:** Guides mines on exactly how many hectares of trees to plant or how much renewable energy to generate to achieve Net Zero.
* **Monetization:** Tracks and calculates surplus offsets, enabling mines to convert environmental stewardship into tradeable carbon credits.
