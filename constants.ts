import { TabId, QuizQuestion, UseCaseScenario } from './types';

export const TABS = [
  { id: TabId.CONCEPT, label: 'The Concept' },
  { id: TabId.SCHEMA, label: 'Schema-on-Read' },
  { id: TabId.ARCHITECTURE, label: 'Architecture' },
  { id: TabId.SWAMP, label: 'The Swamp' },
  { id: TabId.USE_CASES, label: 'Use Cases' },
  { id: TabId.QUIZ, label: 'Quiz' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Data Lakes use which schema approach?",
    options: ["Schema-on-Write", "Schema-on-Read", "No Schema allowed", "Strict Schema"],
    correctAnswer: 1,
    explanation: "Data Lakes use Schema-on-Read, allowing you to store raw data first and define the structure only when you query it."
  },
  {
    id: 2,
    question: "What happens if a Data Lake has no governance or metadata?",
    options: ["It becomes a Data Warehouse", "It becomes a Data Swamp", "It runs faster", "Data is automatically deleted"],
    correctAnswer: 1,
    explanation: "Without proper metadata and cataloging, data becomes unfindable and unusable, turning the Lake into a Swamp."
  },
  {
    id: 3,
    question: "In modern lake architecture, how are storage and compute handled?",
    options: ["Scaled together (coupled)", "Scaled independently (decoupled)", "Compute is not needed", "Storage is fixed"],
    correctAnswer: 1,
    explanation: "Modern architecture decouples storage (e.g., S3) from compute (e.g., Spark), allowing you to pay for exactly what you need of each."
  }
];

export const USE_CASES: UseCaseScenario[] = [
  {
    id: 1,
    text: "Train a Machine Learning model on 10TB of raw images.",
    correctZone: "LAKE",
    explanation: "ML requires raw, unstructured data (images) at scale. Lakes are perfect for this."
  },
  {
    id: 2,
    text: "Generate the monthly CEO financial dashboard (must be 100% accurate).",
    correctZone: "WAREHOUSE",
    explanation: "High-value, repetitive reporting requires the strict structure and performance of a Warehouse."
  },
  {
    id: 3,
    text: "Store real-time sensor logs from 1 million IoT devices for future analysis.",
    correctZone: "LAKE",
    explanation: "High volume, high velocity streaming data is best captured in a Lake first."
  },
  {
    id: 4,
    text: "Analyze customer churn using historical clean structured transaction data.",
    correctZone: "WAREHOUSE",
    explanation: "If the data is already structured and the query is standard business analytics, a Warehouse is often faster."
  },
  {
    id: 5,
    text: "Store unstructured emails and PDF contracts for text mining.",
    correctZone: "LAKE",
    explanation: "Unstructured text documents cannot easily fit into the rows/columns of a Warehouse."
  }
];