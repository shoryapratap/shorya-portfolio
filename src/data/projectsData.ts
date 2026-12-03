export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  highlightCode?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-1",
    num: "01",
    title: "Multithreaded Java Chat Engine",
    category: "Systems & Backend",
    tagline: "High-concurrency TCP socket server with custom thread pool execution",
    description:
      "Engineered a zero-dependency concurrent server architecture capable of maintaining thousands of simultaneous socket connections with ultra-low latency broadcasting.",
    metrics: [
      { label: "Concurrency", value: "10,000+ Sockets" },
      { label: "Latency", value: "< 2ms Broadcast" },
      { label: "Memory Overhead", value: "Minimal Off-Heap" },
    ],
    stack: ["Java 17", "TCP Sockets", "Thread Pools", "Concurrency API"],
    githubUrl: "https://github.com/shoryapratap",
    highlightCode: `server: listening on port 8080...
worker-01: connection accepted from 192.168.1.42
protocol: handshake ok (AES-256)
metrics: peak active pool 128 threads | 0.4ms ping`,
  },
  {
    id: "proj-2",
    num: "02",
    title: "Plant Guard AI Vision Diagnostic",
    category: "Machine Learning & CV",
    tagline: "Real-time crop disease detection using PyTorch & CNN classification",
    description:
      "Trained a high-accuracy Convolutional Neural Network on 50,000+ botanical image samples to identify early-stage plant pathogens and output immediate treatment recommendations.",
    metrics: [
      { label: "Validation Accuracy", value: "98.4%" },
      { label: "Dataset Size", value: "54,300 Samples" },
      { label: "Inference Time", value: "45ms / Image" },
    ],
    stack: ["Python", "PyTorch", "OpenCV", "FastAPI", "React 19"],
    githubUrl: "https://github.com/shoryapratap",
    liveUrl: "https://github.com/shoryapratap",
    highlightCode: `Model: ResNet-50 Custom Classifier
Epoch 45/50 | Loss: 0.0341 | Val Accuracy: 98.42%
Output Diagnostic: Late Blight Detected (Confidence: 99.1%)`,
  },
  {
    id: "proj-3",
    num: "03",
    title: "Customer Churn & Retention Analytics",
    category: "Data Analytics & ML",
    tagline: "Predictive behavioral modeling using XGBoost & SQL cohort analysis",
    description:
      "Analyzed customer behavior across 200,000+ user records to isolate key attrition metrics and build predictive risk scoring models for targeted retention strategies.",
    metrics: [
      { label: "Churn AUC-ROC", value: "0.925" },
      { label: "Records Processed", value: "250K Users" },
      { label: "Revenue Saved", value: "+18.4% Retention" },
    ],
    stack: ["Python", "SQL (PostgreSQL)", "XGBoost", "Pandas", "PowerBI"],
    githubUrl: "https://github.com/shoryapratap",
    highlightCode: `WITH UserCohorts AS (
  SELECT user_id, DATE_TRUNC('month', signup_date) AS cohort
  FROM user_activity
)
SELECT cohort, COUNT(DISTINCT user_id) AS active_users
FROM UserCohorts GROUP BY 1;`,
  },
  {
    id: "proj-4",
    num: "04",
    title: "Algorithmic Risk & Portfolio Optimizer",
    category: "Quantitative Finance",
    tagline: "Monte Carlo risk simulation & Markowitz Efficient Frontier engine",
    description:
      "Calculated Value-at-Risk (VaR) and optimized multi-asset portfolio weights using Sharpe ratio maximization algorithms over historical market price series.",
    metrics: [
      { label: "Simulations", value: "100,000 Iterations" },
      { label: "Sharpe Ratio", value: "2.41 Optimized" },
      { label: "Execution Time", value: "1.2s Parallel" },
    ],
    stack: ["Python", "NumPy", "SciPy", "Matplotlib", "Pandas"],
    githubUrl: "https://github.com/shoryapratap",
    highlightCode: `# Monte Carlo Portfolio VaR (99% Confidence)
sim_returns = np.random.multivariate_normal(mean_returns, cov_matrix, 100000)
var_99 = np.percentile(sim_returns, 1)
print(f"99% Daily VaR: {var_99:.2%}")`,
  },
  {
    id: "proj-5",
    num: "05",
    title: "Healthcare Patient Outcome Predictor",
    category: "Biostatistics & Data Science",
    tagline: "Survival analysis & clinical risk forecasting with Scikit-Learn",
    description:
      "Developed statistical survival models to predict patient readmission likelihood based on vital sign history, lab results, and demographic health factors.",
    metrics: [
      { label: "F1 Score", value: "0.89" },
      { label: "Feature Importance", value: "SHAP Values" },
      { label: "Reduction in Risk", value: "22% Early Warning" },
    ],
    stack: ["Python", "Scikit-Learn", "SHAP", "Lifelines", "Streamlit"],
    githubUrl: "https://github.com/shoryapratap",
    highlightCode: `from lifelines import CoxPHFitter
cph = CoxPHFitter()
cph.fit(df, duration_col='days_in_hospital', event_col='readmitted')
cph.print_summary()`,
  },
  {
    id: "proj-6",
    num: "06",
    title: "E-Commerce Sales Funnel & RFM Segmenter",
    category: "Business Intelligence",
    tagline: "Recency, Frequency, Monetary (RFM) customer grouping & SQL dashboard",
    description:
      "Built automated data extraction scripts to bucket customers into high-value VIP, At-Risk, and Hibernating tiers with dynamic revenue heatmaps.",
    metrics: [
      { label: "Clusters", value: "5 RFM Tiers" },
      { label: "Data Volume", value: "1.2M Transactions" },
      { label: "Refresh Rate", value: "Hourly ETL" },
    ],
    stack: ["SQL", "Python", "Tableau", "PostgreSQL", "dbt"],
    githubUrl: "https://github.com/shoryapratap",
    highlightCode: `SELECT customer_id,
  NTILE(5) OVER (ORDER BY max_date DESC) AS R_score,
  NTILE(5) OVER (ORDER BY total_orders ASC) AS F_score,
  NTILE(5) OVER (ORDER BY total_spend ASC) AS M_score
FROM customer_summary;`,
  },
  {
    id: "proj-7",
    num: "07",
    title: "Automated Data Ingestion & ETL Pipeline",
    category: "Data Engineering",
    tagline: "Orchestrated data extraction with Apache Airflow & PostgreSQL data warehouse",
    description:
      "Created resilient data orchestration pipelines that clean, validate, and load unstructured API feeds into normalized star-schema database tables.",
    metrics: [
      { label: "DAG Reliability", value: "99.98% Success" },
      { label: "Throughput", value: "50,000 rec/sec" },
      { label: "Data Checks", value: "Great Expectations" },
    ],
    stack: ["Python", "Apache Airflow", "PostgreSQL", "Docker", "FastAPI"],
    githubUrl: "https://github.com/shoryapratap",
    highlightCode: `@dag(schedule_interval='@hourly', catchup=False)
def etl_pipeline():
    raw_data = extract_api()
    clean_data = transform_df(raw_data)
    load_warehouse(clean_data)`,
  },
  {
    id: "proj-8",
    num: "08",
    title: "Real-Time Financial Fraud Detector",
    category: "Anomaly Detection",
    tagline: "Streaming anomaly detection on high-frequency transaction logs",
    description:
      "Implemented Isolation Forest and Autoencoder models to flag suspicious credit card transactions in real-time streaming data queues.",
    metrics: [
      { label: "Precision", value: "94.2%" },
      { label: "Processing Speed", value: "12ms / Event" },
      { label: "False Alarm Rate", value: "< 0.05%" },
    ],
    stack: ["Python", "Kafka", "Isolation Forest", "PyTorch", "Redis"],
    githubUrl: "https://github.com/shoryapratap",
    highlightCode: `from sklearn.ensemble import IsolationForest
clf = IsolationForest(contamination=0.01, random_state=42)
preds = clf.fit_predict(transaction_vectors)
# -1 indicates anomaly / fraud attempt`,
  },
];
