import json
import os

notebook_path = r'c:\Users\91775\OneDrive\Documents\Desktop\AIDS-project\SEM05_ML_project\Trial_02\aqi_predictor\aqi.ipynb'

if not os.path.exists(notebook_path):
    print(f"Error: {notebook_path} not found")
    exit(1)

with open(notebook_path, 'r', encoding='utf-8') as f:
    nb = json.load(f)

# Define new cells to be appended
new_cells = [
    {
        "cell_type": "markdown",
        "metadata": {},
        "source": [
            "# --- SENTINEL LIVE RESEARCH HUB ---\n",
            "This section has been automatically integrated to allow real-time analysis of atmospheric patterns across India."
        ]
    },
    {
        "cell_type": "code",
        "execution_count": None,
        "metadata": {},
        "outputs": [],
        "source": [
            "import requests\n",
            "import numpy as np\n",
            "\n",
            "API_BASE = 'http://localhost:8000'\n",
            "\n",
            "def fetch_live_aqi(city_or_uid):\n",
            "    \"\"\"Ingest real-time data from the Sentinel backend.\"\"\"\n",
            "    try:\n",
            "        res = requests.get(f\"{API_BASE}/aqi/{city_or_uid}\")\n",
            "        return res.json()\n",
            "    except Exception as e:\n",
            "        print(f\"Connection Error: {e}\")\n",
            "        return None\n",
            "\n",
            "# Example Research Sync: Mumbai Hub\n",
            "mumbai_live = fetch_live_aqi('mumbai')\n",
            "print(f\"Live Sync Success: {mumbai_live['city']} | AQI: {mumbai_live['aqi']}\")"
        ]
    },
    {
        "cell_type": "markdown",
        "metadata": {},
        "source": [
            "## Hybrid Forecast Calibration\n",
            "Calibration of the ARIMA-Decay logic used in the production dashboard."
        ]
    },
    {
        "cell_type": "code",
        "execution_count": None,
        "metadata": {},
        "outputs": [],
        "source": [
            "from statsmodels.tsa.arima.model import ARIMA\n",
            "\n",
            "def hybrid_forecast(current_val, history_series, steps=7):\n",
            "    \"\"\"\n",
            "    Hybrid Research Kernel:\n",
            "    Combines ARIMA trend with a Real-time Decay factor based on sensor drift.\n",
            "    \"\"\"\n",
            "    # Fit ARIMA (1,1,1) as baseline\n",
            "    model = ARIMA(history_series, order=(1,1,1))\n",
            "    model_fit = model.fit()\n",
            "    forecast = model_fit.forecast(steps=steps)\n",
            "    \n",
            "    # Apply Real-time Correction (Sentinel Pulse)\n",
            "    correction = current_val - history_series.iloc[-1]\n",
            "    hybrid = [val + (correction * (0.8 ** i)) for i, val in enumerate(forecast)]\n",
            "    \n",
            "    return hybrid\n",
            "\n",
            "print(\"Hybrid Research Kernel Initialized.\")"
        ]
    }
]

# Append new cells
nb['cells'].extend(new_cells)

with open(notebook_path, 'w', encoding='utf-8') as f:
    json.dump(nb, f, indent=1)

print(f"Successfully updated {notebook_path} with Sentinel Research Hub features.")
