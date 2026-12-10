export interface SubDiscipline {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  category: 'Core Learning' | 'Perception & Language' | 'Reasoning & Actuation';
  definition: string;
  mechanism: string;
  industryNeedSolved: string;
  realWorldExample: {
    organisation: string;
    application: string;
    outcome: string;
  };
  suitabilityForBespokeFirm: string;
}

export interface LearningParadigm {
  id: string;
  name: string;
  dataRequirement: string;
  mechanism: string;
  typicalAlgorithms: string;
  businessUseCases: string[];
  keyLimitation: string;
}

export interface IndustryCaseStudy {
  organisation: string;
  systemName: string;
  aiType: string;
  problemSolved: string;
  verifiedImpact: string;
}

export interface IndustrySector {
  id: string;
  index: string;
  name: string;
  shortName: string;
  primaryNeed: string;
  overview: string;
  aiTypesDeployed: string[];
  caseStudies: IndustryCaseStudy[];
  benefits: {
    title: string;
    detail: string;
  }[];
  risksAndDrawbacks: {
    title: string;
    detail: string;
  }[];
  evaluativeVerdict: string;
  impactProfile: {
    operationalROI: 'High' | 'Transformative' | 'Moderate-High';
    regulatoryBurden: 'Strict' | 'Elevated' | 'Moderate';
    implementationComplexity: 'High' | 'Moderate-High' | 'Moderate';
    timeToValue: string;
  };
}

export interface BenefitRiskPair {
  id: string;
  dimension: string;
  benefitTitle: string;
  benefitAnalysis: string;
  riskTitle: string;
  riskAnalysis: string;
  mitigationStrategy: string;
  sectorsMostAffected: string;
}

export interface ImplementationFactor {
  id: string;
  index: string;
  title: string;
  summary: string;
  technicalDetail: string;
  commercialImplication: string;
  checklistQuestions: string[];
}

export interface ArchitectureOption {
  id: string;
  approach: string;
  upfrontCost: string;
  timeToDeploy: string;
  dataControl: string;
  bestSuitedFor: string;
  recommendationForFirm: string;
}

export interface RoadmapPhase {
  phase: string;
  timeframe: string;
  title: string;
  focus: string;
  deliverables: string[];
  riskControl: string;
}

export interface CriterionMapping {
  code: 'A.P1' | 'A.P2' | 'A.M1' | 'A.D1';
  level: 'Pass' | 'Pass' | 'Merit' | 'Distinction';
  requirement: string;
  reportSection: string;
  evidenceSummary: string;
}

export interface ReferenceItem {
  id: string;
  citation: string;
  note: string;
}

export const REPORT_BRIEF = {
  qualification: 'Pearson BTEC International Level 3 in Information Technology',
  unit: 'Unit 21: Introduction to Artificial Intelligence (AI)',
  learningAim: 'Learning Aim A: Investigate uses and applications of AI',
  assignmentTitle: 'Artificial Intelligence in Industry — Task 1 Evaluative Report',
  recipient: 'Managing Director / Owner, Independent Bespoke Software Development Company',
  authorRole: 'Software Engineering & AI Strategy Intern',
  executiveSummary: [
    'Artificial Intelligence (AI) has evolved from an academic research discipline into a foundational commercial capability across global industries. For an independent bespoke software development company, client demand is rapidly shifting from deterministic, rule-bound applications toward adaptive systems capable of interpreting unstructured data, forecasting operational risk, and automating complex cognitive workflows.',
    'This evaluative report investigates how core AI concepts and sub-disciplines address specific operational needs across four major sectors—Healthcare, Financial Services, Manufacturing and Logistics, and Retail. Drawing on verified real-world deployments, it weighs measurable productivity, diagnostic, and analytical gains against critical drawbacks including algorithmic bias, model opacity ("black box" behaviour), data privacy exposure, capital intensity, and workforce disruption.',
    'Finally, the report evaluates the technical, legal, and commercial factors required to deliver AI responsibly, concluding with a phased diversification roadmap enabling our software house to capture high-margin AI integration and MLOps contracts without overexposing the business to prohibitive foundational model R&D costs.'
  ],
  pullQuote:
    'Successful AI diversification for a bespoke software firm rarely comes from training foundational models from scratch; it comes from pairing clean domain data, off-the-shelf foundation or ML models, rigorous MLOps governance, and human-in-the-loop accountability.'
};

export const AI_FOUNDATIONS = {
  narrowVsStrong: [
    {
      classification: 'Artificial Narrow Intelligence (ANI / Weak AI)',
      scope: 'Single well-defined task or bounded domain',
      currentReality: 'Comprises 100% of commercial enterprise systems operating today.',
      characteristics:
        'Optimised for specific pattern recognition, classification, prediction, or generation tasks (e.g., fraud scoring, retinal scan triage, demand forecasting). Cannot transfer reasoning independently across unrelated domains.',
      commercialRelevance:
        'Directly actionable for our bespoke client base; delivers predictable ROI when scoped around clear business KPIs.'
    },
    {
      classification: 'Artificial General Intelligence (AGI / Strong AI)',
      scope: 'Human-equivalent cross-domain reasoning, abstraction, and autonomous learning',
      currentReality: 'Theoretical research horizon; does not yet exist in production.',
      characteristics:
        'Would possess generalised cognitive adaptability, common-sense causal reasoning, and self-directed goal formulation across arbitrary tasks without task-specific retraining.',
      commercialRelevance:
        'Important for setting realistic client expectations—preventing stakeholders from confusing generative Large Language Models with autonomous general intelligence.'
    }
  ],
  symbolicVsStatistical:
    'Historically, early enterprise AI relied on Symbolic AI ("Good Old-Fashioned AI"), encoding human domain knowledge as explicit IF–THEN rules inside Expert Systems. While fully transparent and auditable, symbolic systems break down when faced with messy real-world inputs like natural speech, photographs, or non-linear sensor noise. Modern industrial AI predominantly employs Statistical Machine Learning and Deep Learning, inferring probabilistic patterns directly from large historical datasets—trading deterministic transparency for dramatic gains in perceptual accuracy and adaptability.'
};

export const LEARNING_PARADIGMS: LearningParadigm[] = [
  {
    id: 'supervised',
    name: 'Supervised Learning',
    dataRequirement: 'Large volumes of labelled historical input–output pairs',
    mechanism:
      'Algorithms learn a mathematical mapping function from labelled training examples by minimising prediction error against known ground-truth answers.',
    typicalAlgorithms: 'Linear/Logistic Regression, Random Forests, XGBoost, Support Vector Machines, Convolutional Neural Networks',
    businessUseCases: [
      'Credit default risk scoring and customer churn prediction',
      'Automated optical defect classification on factory assembly lines',
      'Medical image triage (classifying benign vs. malignant lesions)'
    ],
    keyLimitation: 'Requires expensive, accurate manual data labelling; inherits any human bias embedded in historical labels.'
  },
  {
    id: 'unsupervised',
    name: 'Unsupervised Learning',
    dataRequirement: 'Unlabelled raw datasets without predefined target answers',
    mechanism:
      'Discovers hidden structure, natural clusters, latent associations, or statistical anomalies inside unlabelled data distributions.',
    typicalAlgorithms: 'K-Means Clustering, DBSCAN, Principal Component Analysis (PCA), Isolation Forests, Autoencoders',
    businessUseCases: [
      'Zero-day payment fraud and network intrusion anomaly detection',
      'Retail customer segmentation and market-basket purchasing affinity',
      'Sensor drift detection in industrial IoT machinery before failure occurs'
    ],
    keyLimitation: 'Discovered clusters can be difficult to interpret or validate commercially without domain expert review.'
  },
  {
    id: 'reinforcement',
    name: 'Reinforcement Learning (RL)',
    dataRequirement: 'Simulated or physical environment with measurable reward/penalty signals',
    mechanism:
      'An autonomous agent learns optimal sequential decision policies through trial-and-error interaction, maximising cumulative long-term reward.',
    typicalAlgorithms: 'Q-Learning, Deep Q-Networks (DQN), Proximal Policy Optimisation (PPO)',
    businessUseCases: [
      'Warehouse robotic pathfinding and dynamic vehicle routing',
      'Data-centre cooling and industrial energy load balancing',
      'Real-time algorithmic bidding and dynamic supply-chain replenishment'
    ],
    keyLimitation: 'Computationally expensive to train; unsafe to explore live in physical or financial environments without high-fidelity digital-twin simulators.'
  }
];

export const SUB_DISCIPLINES: SubDiscipline[] = [
  {
    id: 'ml',
    index: '01',
    name: 'Machine Learning & Predictive Analytics',
    shortLabel: 'Machine Learning',
    category: 'Core Learning',
    definition:
      'A core sub-discipline of AI enabling software systems to automatically improve task performance from experience (data) without being explicitly programmed with hard-coded conditional rules (Taulli, 2019).',
    mechanism:
      'Statistical optimisation adjusts internal model parameters across training iterations to capture correlations in tabular, transactional, or time-series data.',
    industryNeedSolved:
      'Addresses forecasting uncertainty, dynamic pricing, churn prevention, and high-volume risk triage where manual rules cannot keep pace with shifting variables.',
    realWorldExample: {
      organisation: 'Siemens (MindSphere / Senseye)',
      application: 'Time-series anomaly detection on turbine and CNC vibration telemetry.',
      outcome: 'Detects bearing wear weeks before breakdown, reducing unplanned factory downtime by up to 50%.'
    },
    suitabilityForBespokeFirm:
      'High commercial fit: integrates cleanly with existing SQL/ERP client databases via Python/scikit-learn/XGBoost pipelines.'
  },
  {
    id: 'dl',
    index: '02',
    name: 'Deep Learning & Neural Networks',
    shortLabel: 'Deep Learning',
    category: 'Core Learning',
    definition:
      'A specialised subset of Machine Learning utilising multi-layered Artificial Neural Networks (ANNs)—such as Convolutional Neural Networks (CNNs) and Transformers—inspired loosely by biological synaptic hierarchies.',
    mechanism:
      'Each hidden layer extracts progressively abstract feature representations automatically (e.g., pixels → edges → anatomical structures), eliminating manual feature engineering.',
    industryNeedSolved:
      'Solves high-dimensional unstructured data challenges—medical scans, acoustic waveforms, multi-modal documents—where traditional tabular ML fails.',
    realWorldExample: {
      organisation: 'Moorfields Eye Hospital & Google DeepMind',
      application: '3D CNN architecture analysing Optical Coherence Tomography (OCT) retinal scans.',
      outcome: 'Achieved 94%+ referral accuracy across 50+ sight-threatening eye conditions, matching senior consultant ophthalmologists.'
    },
    suitabilityForBespokeFirm:
      'Best adopted via pre-trained open weights or cloud inference APIs rather than training bespoke deep networks from scratch.'
  },
  {
    id: 'nlp',
    index: '03',
    name: 'Natural Language Processing (NLP) & LLMs',
    shortLabel: 'NLP & LLMs',
    category: 'Perception & Language',
    definition:
      'Enables machines to parse, classify, summarise, translate, and generate human text and speech using Transformer attention architectures and semantic embeddings.',
    mechanism:
      'Tokenises unstructured text into high-dimensional vector spaces, capturing contextual meaning, entity relationships, and intent across long documents.',
    industryNeedSolved:
      'Eliminates manual bottlenecks in contract review, clinical note-taking, multilingual customer support, and enterprise knowledge retrieval (Retrieval-Augmented Generation / RAG).',
    realWorldExample: {
      organisation: 'JPMorgan Chase (COiN — Contract Intelligence)',
      application: 'NLP extraction and clause risk classification across commercial loan agreements.',
      outcome: 'Reviewed 12,000 annual agreements in seconds—work previously requiring roughly 360,000 lawyer hours per year.'
    },
    suitabilityForBespokeFirm:
      'Highest immediate revenue opportunity: building private RAG document search and workflow automation atop client knowledge bases.'
  },
  {
    id: 'cv',
    index: '04',
    name: 'Computer Vision (CV)',
    shortLabel: 'Computer Vision',
    category: 'Perception & Language',
    definition:
      'Equips systems to extract actionable semantic understanding from digital images, thermal feeds, X-rays, and live video streams.',
    mechanism:
      'Applies spatial convolutions, object-detection bounding boxes (e.g., YOLO), and semantic segmentation to identify defects, track movement, or verify identity.',
    industryNeedSolved:
      'Replaces fatiguing, error-prone manual visual inspection in manufacturing, speeds radiological triage, and powers cashierless retail checkout.',
    realWorldExample: {
      organisation: 'BMW Group (Regensburg Plant)',
      application: 'Automated optical inspection cameras with edge CV models checking vehicle paintwork and assembly tolerances.',
      outcome: 'Inspects 100% of passing chassis in real time with sub-millimetre consistency.'
    },
    suitabilityForBespokeFirm:
      'Strong niche for industrial/warehouse clients when paired with standard IP camera hardware and edge inference.'
  },
  {
    id: 'robotics',
    index: '05',
    name: 'Robotics & Autonomous Systems',
    shortLabel: 'Robotics',
    category: 'Reasoning & Actuation',
    definition:
      'Combines AI perception (CV, LiDAR SLAM) and Reinforcement Learning path planning with physical electro-mechanical actuation to operate safely in dynamic spaces.',
    mechanism:
      'Continuous sense–plan–act control loops allow autonomous mobile robots (AMRs) and cobots to adapt grips and trajectories around human workers.',
    industryNeedSolved:
      'Addresses severe warehouse labour shortages, repetitive strain injuries, and hazardous industrial inspections (nuclear, offshore, mining).',
    realWorldExample: {
      organisation: 'Amazon Fulfillment Centers (Proteus & Sparrow)',
      application: 'Autonomous mobile robots transporting pod shelving and vision-guided robotic arms sorting irregular parcels.',
      outcome: 'Compressed order-to-dispatch cycles from hours to minutes while handling millions of daily SKU movements.'
    },
    suitabilityForBespokeFirm:
      'Hardware-heavy; our firm should focus on fleet orchestration APIs and warehouse management software integration rather than mechanical engineering.'
  },
  {
    id: 'expert',
    index: '06',
    name: 'Expert Systems & Knowledge Representation',
    shortLabel: 'Expert Systems',
    category: 'Reasoning & Actuation',
    definition:
      'Deterministic AI systems combining a structured Knowledge Base of domain facts with an Inference Engine applying auditable logic rules.',
    mechanism:
      'Applies forward or backward chaining across verified rulesets to produce explainable decisions with an exact audit trail.',
    industryNeedSolved:
      'Essential in tightly regulated domains (tax compliance, medical contraindication checking, aviation checklists) where probabilistic guessing is unacceptable.',
    realWorldExample: {
      organisation: 'Regulated Clinical & Tax Decision Engines',
      application: 'Pharmacogenomic drug–interaction alerting embedded in Electronic Health Record (EHR) software.',
      outcome: 'Guarantees 100% deterministic rule traceability during regulatory audits, increasingly paired with ML via Neuro-Symbolic hybrids.'
    },
    suitabilityForBespokeFirm:
      'Ideal baseline guardrail layer: combining deterministic business rules with probabilistic LLM/ML outputs prevents costly compliance failures.'
  }
];

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    id: 'healthcare',
    index: '01',
    name: 'Healthcare & Clinical Diagnostics',
    shortName: 'Healthcare',
    primaryNeed: 'Early disease detection, clinician workload reduction, and accelerated pharmaceutical R&D',
    overview:
      'Healthcare systems worldwide face acute staffing shortages alongside exponential growth in diagnostic imaging, genomic sequencing, and unstructured clinical records. AI is deployed not to replace clinicians, but to serve as a high-sensitivity triage and administrative co-pilot—flagging subtle anomalies faster than human visual capacity while automating burdensome electronic health record (EHR) documentation.',
    aiTypesDeployed: [
      'Convolutional Neural Networks (Computer Vision) for radiology, ophthalmology, and histopathology',
      'Medical Natural Language Processing (NLP) for ambient clinical scribing and EHR coding',
      'Predictive Machine Learning models for sepsis early-warning and hospital bed-capacity forecasting',
      'Generative & Graph Neural Networks for molecular target screening in drug discovery'
    ],
    caseStudies: [
      {
        organisation: 'Moorfields Eye Hospital & Google DeepMind (UK)',
        systemName: 'Retinal OCT Diagnostic Triage System',
        aiType: 'Deep Learning (3D CNN Segmentation & Classification)',
        problemSolved: 'Backlogs in specialist ophthalmology referrals risking irreversible sight loss from wet AMD and diabetic retinopathy.',
        verifiedImpact: 'Achieved 94%+ diagnostic referral accuracy across 50+ ocular conditions while explaining segmentation layers to clinicians.'
      },
      {
        organisation: 'Microsoft Nuance DAX Copilot / NHS Trusts',
        systemName: 'Ambient Clinical Intelligence',
        aiType: 'Speech Recognition + Transformer NLP',
        problemSolved: 'Clinicians spending up to 2 hours on administrative charting for every hour of direct patient consultation.',
        verifiedImpact: 'Automatically drafts structured clinical notes from doctor–patient dialogue, cutting after-hours documentation by ~50–70%.'
      },
      {
        organisation: 'PathAI',
        systemName: 'Computational Pathology Platform',
        aiType: 'Computer Vision & Supervised Deep Learning',
        problemSolved: 'Inter-observer variability among pathologists grading oncology tissue biopsies.',
        verifiedImpact: 'Quantifies tumour biomarkers at cellular resolution, improving diagnostic consistency in clinical drug trials.'
      }
    ],
    benefits: [
      {
        title: 'Earlier Intervention & Diagnostic Sensitivity',
        detail: 'Detects micro-lesions in mammograms, CT scans, and retinal imagery before symptoms escalate, directly improving patient survival rates.'
      },
      {
        title: 'Reclaimed Clinical Capacity',
        detail: 'Automating clinical scribing and appointment triage frees scarce doctors and nurses for high-empathy patient care.'
      },
      {
        title: 'Compressed Drug Discovery Timelines',
        detail: 'In-silico molecular docking and protein-folding models (e.g., AlphaFold) narrow candidate compounds in months rather than years.'
      }
    ],
    risksAndDrawbacks: [
      {
        title: 'Demographic Dataset Bias & Misdiagnosis',
        detail: 'Models trained predominantly on specific ethnic or age cohorts underperform on under-represented populations (e.g., dermatology models trained on lighter skin tones).'
      },
      {
        title: 'Black-Box Liability & Clinical Trust Deficit',
        detail: 'If a deep neural network cannot justify why it flagged a tumour, physicians hesitate to act and legal liability becomes contested.'
      },
      {
        title: 'Sensitive Patient Data Privacy (HIPAA / UK GDPR)',
        detail: 'Centralising identifiable health records creates high-value targets for ransomware and re-identification attacks.'
      }
    ],
    evaluativeVerdict:
      'Healthcare demonstrates the highest societal upside from AI, yet faces the strictest regulatory friction (MHRA/FDA medical device certification). For our software firm, non-diagnostic operational AI—such as intelligent patient scheduling, referral routing, and clinician admin automation—offers far safer commercial entry than regulated diagnostic tools.',
    impactProfile: {
      operationalROI: 'Transformative',
      regulatoryBurden: 'Strict',
      implementationComplexity: 'High',
      timeToValue: '12–24 months (clinical) · 3–6 months (admin)'
    }
  },
  {
    id: 'finance',
    index: '02',
    name: 'Financial Services, Banking & Risk',
    shortName: 'Financial Services',
    primaryNeed: 'Real-time fraud prevention, regulatory compliance automation, and dynamic credit underwriting',
    overview:
      'Global banking processes billions of instantaneous digital transactions daily—far beyond the inspection capacity of human compliance teams. Financial institutions deploy statistical machine learning and NLP to evaluate transaction legitimacy in milliseconds, detect money-laundering networks, and extract obligations from complex legal contracts.',
    aiTypesDeployed: [
      'Unsupervised Anomaly Detection & Supervised Ensemble ML (XGBoost) for real-time payment fraud scoring',
      'Graph Neural Networks (GNNs) for Anti-Money Laundering (AML) ring detection',
      'Enterprise NLP & Document Extraction for contract intelligence and regulatory reporting',
      'Conversational AI & Virtual Assistants for 24/7 retail banking triage'
    ],
    caseStudies: [
      {
        organisation: 'JPMorgan Chase',
        systemName: 'COiN (Contract Intelligence)',
        aiType: 'Natural Language Processing & Image Recognition',
        problemSolved: 'Manual legal review of 12,000+ complex annual commercial credit agreements causing delays and human error.',
        verifiedImpact: 'Extracts 150+ critical contract attributes in seconds, eliminating roughly 360,000 hours of manual legal review annually.'
      },
      {
        organisation: 'Mastercard',
        systemName: 'Decision Intelligence Pro',
        aiType: 'Real-Time Recurrent / Ensemble Machine Learning',
        problemSolved: 'High false-positive card declines frustrating legitimate cardholders alongside evolving synthetic fraud.',
        verifiedImpact: 'Scores 143+ billion annual transactions in <50 milliseconds, lifting fraud detection accuracy by ~20% while reducing false declines.'
      },
      {
        organisation: 'PayPal',
        systemName: 'Deep Learning Fraud Risk Engine',
        aiType: 'Supervised + Unsupervised Anomaly Detection',
        problemSolved: 'Zero-day account takeover and cross-border payment anomalies across diverse merchant categories.',
        verifiedImpact: 'Maintains sub-0.1% loss rates across trillions in annual payment volume with real-time behavioural profiling.'
      }
    ],
    benefits: [
      {
        title: 'Millisecond Fraud Containment & False-Positive Reduction',
        detail: 'Distinguishes subtle legitimate travel behaviour from genuine account compromise, protecting both bank capital and customer loyalty.'
      },
      {
        title: 'Automated Regulatory Compliance (RegTech)',
        detail: 'Continuously screens KYC/AML filings and extracts legal clauses at orders-of-magnitude lower cost per audit.'
      },
      {
        title: 'Expanded Financial Inclusion',
        detail: 'Alternative cash-flow underwriting enables responsible credit scoring for thin-file borrowers lacking legacy credit histories.'
      }
    ],
    risksAndDrawbacks: [
      {
        title: 'Proxy Discrimination & Redlining',
        detail: 'Even when protected attributes (race, gender) are removed, ML models can infer them via postcode or spending proxies, violating equality law.'
      },
      {
        title: 'GDPR Article 22 & Explainability Mandates',
        detail: 'Customers rejected for credit have a legal right to meaningful explanation—difficult with opaque deep ensembles unless SHAP/LIME Explainable AI is engineered.'
      },
      {
        title: 'Adversarial Attacks & Systemic Flash Crashes',
        detail: 'Correlated algorithmic trading models reacting identically to news shocks can amplify market volatility within seconds.'
      }
    ],
    evaluativeVerdict:
      'Finance achieves rapid, quantifiable ROI because its data is already structured, digital, and high-frequency. However, stringent FCA/GDPR auditability makes Explainable AI (XAI) mandatory. Bespoke fintech clients urgently need transparent compliance automation and explainable risk dashboards rather than opaque black-box scoring.',
    impactProfile: {
      operationalROI: 'Transformative',
      regulatoryBurden: 'Strict',
      implementationComplexity: 'Moderate-High',
      timeToValue: '3–9 months'
    }
  },
  {
    id: 'manufacturing',
    index: '03',
    name: 'Manufacturing, Logistics & Supply Chain',
    shortName: 'Manufacturing & Logistics',
    primaryNeed: 'Eliminating unplanned equipment downtime, zero-defect quality control, and route optimisation',
    overview:
      'Industrial margins depend heavily on asset uptime, defect rates, and fuel/fleet efficiency. By pairing Industrial Internet of Things (IIoT) sensor streams with predictive machine learning, computer vision, and autonomous robotics, manufacturers shift from costly reactive repairs ("fix when broken") to proactive condition-based maintenance and resilient supply chains.',
    aiTypesDeployed: [
      'Time-Series Predictive Maintenance (LSTM / Isolation Forests) on vibration, acoustic, and thermal telemetry',
      'Edge Computer Vision for high-speed automated optical inspection (AOI)',
      'Autonomous Mobile Robots (AMRs) & Vision-Guided Robotic Arms',
      'Combinatorial & Reinforcement Learning Route Optimisation'
    ],
    caseStudies: [
      {
        organisation: 'UPS (United Parcel Service)',
        systemName: 'ORION (On-Road Integrated Optimisation and Navigation)',
        aiType: 'Heuristic & Machine Learning Route Optimisation',
        problemSolved: 'Inefficient static delivery routes wasting millions of gallons of fuel across 100,000+ daily package stops.',
        verifiedImpact: 'Saves approximately 100 million miles driven and ~10 million gallons of fuel per year across US operations.'
      },
      {
        organisation: 'Siemens Digital Industries',
        systemName: 'Senseye Predictive Maintenance',
        aiType: 'Unsupervised & Supervised Time-Series ML',
        problemSolved: 'Catastrophic unscheduled assembly-line stops costing automotive plants up to $20,000+ per minute.',
        verifiedImpact: 'Predicts mechanical degradation weeks ahead, lowering unplanned downtime by up to 50% and maintenance costs by 10–40%.'
      },
      {
        organisation: 'Amazon Fulfillment Network',
        systemName: 'Proteus AMR & Sparrow Robotic Sorting',
        aiType: 'Computer Vision + Autonomous Navigation AI',
        problemSolved: 'Fulfilment bottlenecks and musculoskeletal strain from manual heavy pod movement.',
        verifiedImpact: 'Co-operates safely alongside human associates, compressing click-to-ship cycle times and expanding warehouse storage density by ~40%.'
      }
    ],
    benefits: [
      {
        title: 'Drastic Reduction in Unplanned Downtime',
        detail: 'Scheduling repairs during planned off-shift windows extends machinery lifespan and prevents cascading supply-chain delays.'
      },
      {
        title: '100% Inline Quality Inspection & Lower Carbon Footprint',
        detail: 'CV inspects every manufactured part rather than small statistical samples, while route AI cuts fuel emissions significantly.'
      },
      {
        title: 'Improved Workplace Ergonomics & Safety',
        detail: 'Autonomous systems absorb hazardous, high-heat, or repetitive heavy-lifting tasks.'
      }
    ],
    risksAndDrawbacks: [
      {
        title: 'High Upfront CapEx & Legacy OT Integration',
        detail: 'Retrofitting 20-year-old PLC factory machinery with sensors, edge compute, and robotics requires substantial capital before ROI materialises.'
      },
      {
        title: 'OT/IT Cybersecurity Attack Surface',
        detail: 'Connecting industrial control networks to cloud AI platforms introduces operational disruption risks if zero-trust segmentation fails.'
      },
      {
        title: 'Workforce Displacement & Retraining Friction',
        detail: 'Warehouse and assembly automation shifts demand away from manual roles toward scarce mechatronics and data technicians.'
      }
    ],
    evaluativeVerdict:
      'Manufacturing and logistics deliver durable, tangible cost savings—especially in predictive maintenance and logistics routing, which do not face the same personal-data privacy barriers as healthcare or consumer finance. Software-only optimisation (scheduling, routing, inventory forecasting) offers mid-market clients rapid payback without heavy robotics CapEx.',
    impactProfile: {
      operationalROI: 'High',
      regulatoryBurden: 'Moderate',
      implementationComplexity: 'High',
      timeToValue: '6–15 months'
    }
  },
  {
    id: 'retail',
    index: '04',
    name: 'Retail & E-Commerce',
    shortName: 'Retail & E-Commerce',
    primaryNeed: 'Hyper-personalisation, accurate demand forecasting, and markdown/waste reduction',
    overview:
      'Modern retail operates on razor-thin net margins where overstocking forces destructive discounting and stockouts immediately lose customers to competitors. AI transforms retail from static merchandising into responsive, individualised experiences—combining behavioural recommendation engines with hyper-local inventory forecasting.',
    aiTypesDeployed: [
      'Collaborative Filtering & Deep Neural Recommendation Systems',
      'Multi-Horizon Demand Forecasting & Dynamic Markdown Pricing',
      'Computer Vision for Visual Search, Virtual Try-On, and Checkout-Free Stores',
      'Conversational Generative AI Shopping Assistants & Automated Returns Triage'
    ],
    caseStudies: [
      {
        organisation: 'Amazon Retail',
        systemName: 'Item-to-Item Collaborative Filtering & Just Walk Out',
        aiType: 'Deep Recommendation Engines + Sensor-Fusion Computer Vision',
        problemSolved: 'Discovery friction across hundreds of millions of SKUs and physical queue abandonment.',
        verifiedImpact: 'Product recommendations historically drive ~35% of total Amazon e-commerce revenue by lifting average order value.'
      },
      {
        organisation: 'Inditex (Zara)',
        systemName: 'AI Demand & Store Allocation Platform',
        aiType: 'Time-Series Predictive ML + RFID Telemetry',
        problemSolved: 'Fast-fashion overproduction waste and slow regional restocking of trending garments.',
        verifiedImpact: 'Adjusts store-level inventory shipments twice weekly using live sell-through and weather signals, sharply cutting end-of-season markdowns.'
      },
      {
        organisation: 'Sephora',
        systemName: 'Visual Artist & Shade Match AI',
        aiType: 'Computer Vision + Augmented Reality Facial Landmarking',
        problemSolved: 'High online cosmetics return rates caused by inaccurate shade selection.',
        verifiedImpact: 'Increases customer purchase confidence and conversion while reducing colour-mismatch returns.'
      }
    ],
    benefits: [
      {
        title: 'Personalised Conversion & Basket Uplift',
        detail: 'Relevant product discovery surfaces long-tail catalogue items to high-intent shoppers without manual merchandising.'
      },
      {
        title: 'Reduced Inventory Waste & Working Capital Lock-Up',
        detail: 'Accurate SKU-level forecasting minimises perishable spoilage and unsold seasonal stock.'
      },
      {
        title: '24/7 Multilingual Customer Support',
        detail: 'RAG-grounded chatbots resolve routine order-tracking and sizing queries instantly, leaving complex complaints to human agents.'
      }
    ],
    risksAndDrawbacks: [
      {
        title: 'Consumer Surveillance & Consent Fatigue (GDPR)',
        detail: 'Aggressive cross-site behavioural tracking and facial-recognition retail analytics trigger regulatory fines and brand backlash.'
      },
      {
        title: 'Dynamic Pricing Fairness & Brand Erosion',
        detail: 'Algorithmic surge pricing perceived as exploitative damages long-term consumer trust.'
      },
      {
        title: 'Generative Chatbot Hallucinations',
        detail: 'Unconstrained retail chatbots inventing non-existent refund policies or prices expose retailers to binding legal liability (e.g., Air Canada precedent).'
      }
    ],
    evaluativeVerdict:
      'Retail provides the lowest-friction entry point for an independent software firm: data is abundant, safety risks are low, and ROI on search, recommendations, and demand forecasting is measurable within one quarter—provided privacy compliance and strict chatbot guardrails are enforced.',
    impactProfile: {
      operationalROI: 'High',
      regulatoryBurden: 'Moderate',
      implementationComplexity: 'Moderate',
      timeToValue: '2–6 months'
    }
  }
];

export const BENEFIT_RISK_PAIRS: BenefitRiskPair[] = [
  {
    id: 'efficiency-displacement',
    dimension: 'Productivity vs. Workforce Impact',
    benefitTitle: '24/7 Throughput & Administrative Relief',
    benefitAnalysis:
      'AI eliminates cognitive drudgery across high-volume triage—reviewing 12,000+ legal contracts at JPMorgan or drafting clinical notes in healthcare—without fatigue, allowing skilled staff to focus on judgement and customer relationships.',
    riskTitle: 'Workforce Displacement & Skill Polarisation',
    riskAnalysis:
      'Routine clerical, tier-1 support, and repetitive warehouse roles face contraction while demand surges for scarce ML engineers, threatening industrial relations and widening regional skill gaps.',
    mitigationStrategy:
      'Position systems as human-augmenting "co-pilots" paired with structured internal reskilling programmes.',
    sectorsMostAffected: 'Finance, Retail Support, Logistics'
  },
  {
    id: 'accuracy-bias',
    dimension: 'Pattern Precision vs. Algorithmic Bias',
    benefitTitle: 'Superhuman Consistency on High-Dimensional Data',
    benefitAnalysis:
      'Computer vision and ensemble models detect microscopic assembly defects, multi-variable fraud rings, and early retinal pathologies invisible to the unaided eye across millions of cases.',
    riskTitle: 'Amplification of Historical Discrimination',
    riskAnalysis:
      'Models trained on skewed historical records systematically penalise minority demographics (e.g., biased hiring screeners, uneven medical diagnostic accuracy, or proxy credit redlining).',
    mitigationStrategy:
      'Perform stratified dataset audits, fairness testing across protected groups, and continuous bias drift monitoring.',
    sectorsMostAffected: 'Healthcare, Financial Services, HR Tech'
  },
  {
    id: 'speed-opacity',
    dimension: 'Decision Velocity vs. Black-Box Opacity',
    benefitTitle: 'Sub-Second Real-Time Execution',
    benefitAnalysis:
      'Transaction scoring in <50 ms at Mastercard or real-time edge optical inspection enables preventative intervention before fraud or defective goods leave the pipeline.',
    riskTitle: 'Lack of Explainability (XAI) & Accountability Gaps',
    riskAnalysis:
      'Deep neural networks with millions of parameters cannot naturally articulate why a loan was denied or a scan flagged, creating legal deadlock under GDPR Article 22 and clinical liability.',
    mitigationStrategy:
      'Integrate SHAP/LIME feature attribution layers and maintain mandatory Human-in-the-Loop (HITL) sign-off for high-stakes decisions.',
    sectorsMostAffected: 'Healthcare, Banking, Legal'
  },
  {
    id: 'scale-cost',
    dimension: 'Competitive Scale vs. Capital & Carbon Cost',
    benefitTitle: 'Compounding Data Flywheels & R&D Speed',
    benefitAnalysis:
      'Once deployed, marginal inference cost per query drops sharply, enabling mid-sized organisations to offer personalised service and predictive analytics previously exclusive to tech giants.',
    riskTitle: 'High CapEx, Vendor Lock-In & Energy Intensity',
    riskAnalysis:
      'Training large custom models demands expensive GPU clusters, continuous MLOps engineering to combat model drift, and high electricity/water consumption—often yielding negative ROI when poorly scoped.',
    mitigationStrategy:
      'Avoid training custom foundation models; adopt APIs, small fine-tuned open models, and clear TCO gating before build.',
    sectorsMostAffected: 'Manufacturing, SMEs across all sectors'
  },
  {
    id: 'personalisation-privacy',
    dimension: 'Hyper-Personalisation vs. Security & Hallucination',
    benefitTitle: 'Tailored Experiences & Proactive Forecasting',
    benefitAnalysis:
      'Retailers lift conversion via individualised discovery while hospitals and factories anticipate capacity bottlenecks weeks ahead.',
    riskTitle: 'Data Leakage, Prompt Injection & Hallucinations',
    riskAnalysis:
      'Aggregating sensitive data enlarges breach blast radius, while generative LLMs can fabricate plausible falsehoods or leak confidential context via adversarial prompts.',
    mitigationStrategy:
      'Enforce strict RAG grounding, RBAC data isolation, PII redaction, and deterministic output validation.',
    sectorsMostAffected: 'Retail, Healthcare, Enterprise SaaS'
  }
];

export const IMPLEMENTATION_FACTORS: ImplementationFactor[] = [
  {
    id: 'data-readiness',
    index: '01',
    title: 'Data Quality, Governance & Lineage',
    summary: 'AI systems are strictly bounded by the accuracy, completeness, and representativeness of underlying organisational data ("garbage in, garbage out").',
    technicalDetail:
      'Siloed legacy databases, inconsistent schemas, missing timestamps, and unlabelled records account for the majority of failed AI pilots. Establishing automated ETL pipelines, schema validation, and data-lineage tracking is prerequisite work before selecting any model.',
    commercialImplication:
      'Our software company can sell paid "Data Readiness & Pipeline Audits" as an immediate, low-risk Phase 1 engagement before any AI build begins.',
    checklistQuestions: [
      'Is historical data digitised, structured, and accessible via clean APIs?',
      'Are target labels verified and free from historical human bias?',
      'Do we have sufficient volume and edge-case coverage?'
    ]
  },
  {
    id: 'tco-architecture',
    index: '02',
    title: 'Architecture Economics (Build vs. Fine-Tune vs. API)',
    summary: 'Choosing the wrong technical tier destroys project profitability; bespoke software firms must match model complexity to measurable ROI.',
    technicalDetail:
      'Training neural networks from scratch incurs unsustainable GPU compute and specialist PhD costs. Most SME/mid-market problems are solved faster and cheaper using classical tabular ML (XGBoost), RAG over commercial LLM APIs, or targeted LoRA fine-tuning of compact open models.',
    commercialImplication:
      'Protects our firm’s delivery margins and prevents clients from over-investing in unnecessary custom model R&D.',
    checklistQuestions: [
      'Can a deterministic rule or classical ML model solve 90% of this problem cheaply?',
      'What are ongoing token/inference costs at projected production scale?',
      'Is vendor lock-in mitigated through model-abstraction interfaces?'
    ]
  },
  {
    id: 'legal-compliance',
    index: '03',
    title: 'Regulatory, Legal & Ethical Compliance',
    summary: 'AI deployments must align with UK/EU GDPR, the EU AI Act risk tiers, and sector-specific regulators (FCA, MHRA, ICO).',
    technicalDetail:
      'Under the EU AI Act, biometric surveillance, credit scoring, hiring tools, and medical diagnostics fall into High-Risk tiers requiring documented risk management, technical transparency, dataset governance, and human oversight. GDPR Article 22 restricts solely automated decisions with legal or similarly significant effects.',
    commercialImplication:
      'Embedding compliance-by-design differentiates our bespoke firm from low-cost agencies and shields both us and our clients from statutory fines.',
    checklistQuestions: [
      'Does the EU AI Act classify this use case as Minimal, Limited, or High Risk?',
      'Is PII anonymised or isolated from third-party model training?',
      'Can affected end-users obtain a meaningful explanation or human appeal?'
    ]
  },
  {
    id: 'xai-hitl',
    index: '04',
    title: 'Explainable AI (XAI) & Human-in-the-Loop Controls',
    summary: 'High-stakes decisions require confidence scores, transparent feature attributions, and explicit human escalation paths.',
    technicalDetail:
      'Integrating SHAP (SHapley Additive exPlanations) values for tabular models, citation-backed retrieval for RAG assistants, and confidence thresholds that route ambiguous cases to human specialists ensures safe operational reliability.',
    commercialImplication:
      'Builds client executive trust and dramatically accelerates user adoption among cautious clinical, legal, or finance staff.',
    checklistQuestions: [
      'Are model outputs paired with confidence bounds and source citations?',
      'What happens automatically when model confidence drops below threshold?',
      'Who holds legal accountability for final operational sign-off?'
    ]
  },
  {
    id: 'mlops-drift',
    index: '05',
    title: 'Legacy Integration, MLOps & Model Drift',
    summary: 'Unlike traditional deterministic code, AI models degrade silently in production as real-world consumer or market patterns shift ("concept drift").',
    technicalDetail:
      'Deploying an AI model into existing ERP, CRM, or EHR systems requires robust REST/event-driven APIs, latency budgets, automated accuracy telemetry, shadow deployments, and scheduled retraining pipelines.',
    commercialImplication:
      'Creates a lucrative recurring revenue stream: annual MLOps monitoring, drift retraining, and prompt/evaluation maintenance retainers.',
    checklistQuestions: [
      'How will inference integrate seamlessly into existing staff workflows?',
      'Which automated alerts detect accuracy decay or input data drift?',
      'What is the fallback deterministic workflow if the AI endpoint goes offline?'
    ]
  },
  {
    id: 'change-management',
    index: '06',
    title: 'Organisational Change & Workforce Upskilling',
    summary: 'Technical accuracy fails if frontline employees distrust, bypass, or misunderstand the AI system.',
    technicalDetail:
      'Involving end-users early during UX prototyping, clarifying that AI augments rather than surveils staff, and delivering role-specific training prevents shadow IT workarounds and cultural resistance.',
    commercialImplication:
      'Higher user adoption guarantees measurable client ROI, driving referrals and multi-phase contract renewals.',
    checklistQuestions: [
      'Have frontline operators co-designed the AI interface and escalation flow?',
      'Do staff know how to spot AI hallucinations or edge-case errors?',
      'Are clear KPIs tracking business outcomes rather than vanity AI usage?'
    ]
  }
];

export const ARCHITECTURE_OPTIONS: ArchitectureOption[] = [
  {
    id: 'api-rag',
    approach: 'Commercial API + Retrieval-Augmented Generation (RAG)',
    upfrontCost: 'Low (£10k–£35k)',
    timeToDeploy: '4–8 weeks',
    dataControl: 'Moderate–High (Zero-retention enterprise APIs + local vector DB)',
    bestSuitedFor: 'Internal knowledge search, customer support triage, document summarisation',
    recommendationForFirm: 'Primary Core Offering — fastest time to revenue for existing bespoke software clients.'
  },
  {
    id: 'classical-ml',
    approach: 'Bespoke Tabular / Predictive ML (XGBoost, Scikit-Learn)',
    upfrontCost: 'Moderate (£20k–£60k)',
    timeToDeploy: '6–12 weeks',
    dataControl: 'Full (Hosted inside client VPC / on-premise)',
    bestSuitedFor: 'Churn prediction, demand forecasting, fraud scoring, predictive maintenance',
    recommendationForFirm: 'High-Margin Expansion — leverages our team’s existing SQL, backend, and Python skills.'
  },
  {
    id: 'fine-tune',
    approach: 'Fine-Tuned Open-Weight Model (Llama / Mistral / YOLO)',
    upfrontCost: 'Moderate–High (£40k–£100k+)',
    timeToDeploy: '3–5 months',
    dataControl: 'Full (Self-hosted private inference)',
    bestSuitedFor: 'Air-gapped healthcare/defence environments, specialised edge Computer Vision',
    recommendationForFirm: 'Selective Specialist Tier — offer once MLOps capability is mature.'
  },
  {
    id: 'from-scratch',
    approach: 'Pre-Training Foundation Model from Scratch',
    upfrontCost: 'Prohibitive (£1M–£50M+)',
    timeToDeploy: '12–24+ months',
    dataControl: 'Full',
    bestSuitedFor: 'Hyperscalers and sovereign AI labs only',
    recommendationForFirm: 'Avoid — financially unviable and strategically unnecessary for a bespoke software agency.'
  }
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 01',
    timeframe: 'Months 1–3',
    title: 'Data Readiness & Applied AI Integration',
    focus: 'Embed low-risk, high-value AI features into existing bespoke web/ERP client systems.',
    deliverables: [
      'Launch paid Data Audit & ETL Pipeline Readiness consulting packages',
      'Deliver private RAG document assistants and automated workflow triage using zero-retention enterprise LLM APIs',
      'Upskill 2–3 senior backend developers in Python data engineering, evaluation harnesses, and prompt/guardrail design'
    ],
    riskControl: 'Zero custom foundation model liability; strict human review on all external outputs.'
  },
  {
    phase: 'Phase 02',
    timeframe: 'Months 4–9',
    title: 'Predictive Analytics & Vertical Solutions',
    focus: 'Expand into high-margin predictive ML for Retail, Logistics, and Financial Operations.',
    deliverables: [
      'Build tabular forecasting engines (inventory demand, churn, equipment maintenance alerts)',
      'Implement SHAP Explainable AI dashboards inside client admin portals',
      'Introduce recurring MLOps & Drift Monitoring support retainers (15–20% annual ARR)'
    ],
    riskControl: 'Formal GDPR DPIA templates, bias testing suites, and deterministic fallback logic.'
  },
  {
    phase: 'Phase 03',
    timeframe: 'Months 10–18',
    title: 'Specialised Edge CV & Regulated Governance',
    focus: 'Selective expansion into Computer Vision quality inspection and ISO/IEC 42001-aligned enterprise delivery.',
    deliverables: [
      'Deploy edge optical inspection prototypes for manufacturing/warehouse clients',
      'Establish formal AI Governance & EU AI Act compliance documentation practice',
      'Partner with specialist hardware vendors rather than holding physical robotics inventory'
    ],
    riskControl: 'Strict contractual scope boundaries separating software decision-support from certified medical/safety hardware.'
  }
];

export const CRITERIA_MAPPINGS: CriterionMapping[] = [
  {
    code: 'A.P1',
    level: 'Pass',
    requirement: 'Describe how the fundamental concepts of AI are used in industry to meet specific identified needs.',
    reportSection: 'Section 01 (Fundamental AI Concepts) & Section 02 (Industry Applications)',
    evidenceSummary:
      'Defines Narrow vs. Strong AI, Symbolic vs. Statistical AI, Supervised/Unsupervised/Reinforcement Learning, and 6 core sub-disciplines (ML, Deep Learning, NLP, CV, Robotics, Expert Systems), explicitly mapping each to concrete industrial problems and verified case studies.'
  },
  {
    code: 'A.P2',
    level: 'Pass',
    requirement: 'Explain the associated benefits, risks and drawbacks of AI in different industries.',
    reportSection: 'Section 02 (Sector Deep Dives) & Section 03 (Benefits & Risks Analysis)',
    evidenceSummary:
      'Explains sector-specific benefits (diagnostic sensitivity, <50 ms fraud detection, 50% downtime reduction, 35% recommendation revenue) alongside concrete risks (demographic bias, GDPR/HIPAA exposure, black-box opacity, CapEx barriers, hallucinations) across four distinct industries.'
  },
  {
    code: 'A.M1',
    level: 'Merit',
    requirement: 'Analyse the benefits, risks and drawbacks of AI and how they impact on different industries.',
    reportSection: 'Section 03 (Comparative Benefit–Risk Matrix) & Section 04 (Implementation Factors)',
    evidenceSummary:
      'Goes beyond listing pros/cons by pairing opposing forces (Productivity vs. Displacement, Precision vs. Bias, Velocity vs. Opacity, Scale vs. CapEx) and analysing how sector characteristics—data structure, regulation, and physical hardware needs—alter net industry impact.'
  },
  {
    code: 'A.D1',
    level: 'Distinction',
    requirement: 'Evaluate the impact of AI on different industries.',
    reportSection: 'Executive Summary, Sector Verdicts, Section 03 Impact Horizon & Section 04 Strategic Roadmap',
    evidenceSummary:
      'Makes reasoned, evidence-backed evaluative judgements weighing transformative long-term potential against regulatory, ethical, and financial realities—culminating in actionable commercial advice identifying which AI service lines an independent bespoke software firm should pursue versus avoid.'
  }
];

export const REFERENCES: ReferenceItem[] = [
  {
    id: 'ref-1',
    citation: 'Taulli, T. (2019). Artificial Intelligence Basics: A Non-Technical Introduction. 1st ed. Berkeley, CA: Apress. ISBN 978-1-4842-5027-3.',
    note: 'Core textbook reference covering machine learning, deep learning, robotics, NLP, and business implementation considerations.'
  },
  {
    id: 'ref-2',
    citation: 'Pearson (2023). Digital Technologies for Non-Experts: Introduction to Artificial Intelligence. Pearson UK Learning Hub.',
    note: 'Official BTEC curriculum framework distinguishing AI sub-disciplines, Narrow vs. Strong AI, and ethical governance.'
  },
  {
    id: 'ref-3',
    citation: 'De Fauw, J., Ledsam, J.R., Romera-Paredes, B. et al. (2018). Clinically applicable deep learning for diagnosis and referral in retinal disease. Nature Medicine, 24(9), pp. 1342–1350.',
    note: 'Peer-reviewed study of Moorfields Eye Hospital and DeepMind 3D OCT retinal diagnostic triage.'
  },
  {
    id: 'ref-4',
    citation: 'European Parliament & Council (2024). Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence (Artificial Intelligence Act).',
    note: 'Risk-tier regulatory framework governing high-risk clinical, biometric, and financial AI deployments.'
  },
  {
    id: 'ref-5',
    citation: 'JPMorgan Chase & Co. (2017–2024). Annual Report & COiN (Contract Intelligence) Technology Disclosures; Mastercard (2024) Decision Intelligence Overview; UPS (2023) ORION Sustainability & Route Optimisation Brief.',
    note: 'Primary corporate case-study disclosures supporting financial and logistics impact metrics.'
  }
];
