"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";


export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-slate-100 px-6 md:px-16">
      {/* HERO */}
      <section className="py-20 text-center" id="home">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Samarjeet Singh 
        </motion.h1>

        <p className="mt-4 text-lg text-slate-300">
          AI/ML Engineer · Algorithmic Trading & Financial Modeling
        </p>

        <p className="mt-2 max-w-2xl mx-auto text-slate-400">
          I design and build data‑driven trading systems, machine learning
          models, and scalable analytics pipelines — from research to
          deployment.
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <a href="#projects">
            <button className="rounded-2xl px-5 py-2 bg-slate-100 text-slate-900 font-medium hover:bg-slate-200">
              View Projects
            </button>
          </a>
          <a
            href="/Samarjeet_Singh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="rounded-2xl px-5 py-2 border border-slate-500 hover:bg-slate-900">
              Download Resume
            </button>
          </a>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-16" id="projects">
        <h2 className="text-3xl font-semibold mb-8">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Trading App */}
          <div className="rounded-2xl bg-slate-900/80 shadow-lg border border-slate-800">
            <div className="p-6">
              <h3 className="text-xl font-semibold">
                AI-Based Trading Signal Engine
              </h3>
              <p className="mt-2 text-slate-400">
                Machine learning engine that generates Buy/Hold/Sell signals
                using technical indicators with backtesting and risk analytics.
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Python · Scikit-learn · Pandas · Streamlit
              </p>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://github.com/samar817/Trading-App"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="px-3 py-1 text-sm rounded-md border border-slate-600 hover:bg-slate-800">
                    Code
                  </button>
                </a>
                <a
                  href="https://trading-app-8ynf7jtdhch7bgjddw6ff5.streamlit.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="px-3 py-1 text-sm rounded-md bg-slate-100 text-slate-900 hover:bg-slate-200">
                    Live Demo
                  </button>
                </a>
              </div>
            </div>
          </div>

          {/* LSTM Forecast App */}
          <div className="rounded-2xl bg-slate-900/80 shadow-lg border border-slate-800">
            <div className="p-6">
              <h3 className="text-xl font-semibold">
                LSTM Stock Price Forecasting
              </h3>
              <p className="mt-2 text-slate-400">
                Deep learning time‑series model forecasting short‑term stock
                trends with LSTM networks and evaluation on multiple assets.
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Python · TensorFlow · Time Series
              </p>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://github.com/samar817/lstm-forecast-app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="px-3 py-1 text-sm rounded-md border border-slate-600 hover:bg-slate-800">
                    Code
                  </button>
                </a>
              </div>
            </div>
          </div>

          {/* Market Analytics / Data Pipeline */}
          <div className="rounded-2xl bg-slate-900/80 shadow-lg border border-slate-800">
            <div className="p-6">
              <h3 className="text-xl font-semibold">Market Data Pipeline</h3>
              <p className="mt-2 text-slate-400">
                Real‑time stock market data ingestion and analytics app with
                REST APIs, caching, and dashboards.
              </p>
              <p className="mt-2 text-sm text-slate-500">
                FastAPI · Docker · SQL · Visualization
              </p>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://github.com/samar817/market-analytics-app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="px-3 py-1 text-sm rounded-md border border-slate-600 hover:bg-slate-800">
                    Code
                  </button>
                </a>
              </div>
            </div>
          </div>

          {/* FII/DII Dashboard */}
          <div className="rounded-2xl bg-slate-900/80 shadow-lg border border-slate-800">
            <div className="p-6">
              <h3 className="text-xl font-semibold">
                FII/DII Market Flow Dashboard
              </h3>
              <p className="mt-2 text-slate-400">
                Interactive dashboard visualizing institutional flows, index
                moves, and sector‑wise positioning for Indian markets.
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Pandas · Streamlit · Data Visualization
              </p>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://github.com/samar817"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="px-3 py-1 text-sm rounded-md border border-slate-600 hover:bg-slate-800">
                    Code
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="py-16" id="skills">
        <h2 className="text-3xl font-semibold mb-4">Skills</h2>
        <p className="text-slate-400 max-w-3xl">
          Python · Machine Learning · Deep Learning (LSTM) · Pandas · NumPy ·
          Scikit-learn · TensorFlow · Streamlit · FastAPI · Docker · AWS · Data
          Visualization · Trading Analytics · Time Series Modeling · Risk
          Analytics
        </p>
      </section>

      {/* CONTACT */}
      <section className="py-16 border-t border-slate-800" id="contact">
        <h2 className="text-3xl font-semibold mb-6">Contact</h2>
        <div className="flex flex-wrap gap-6 items-center">
          <a
            href="mailto:ssamarjeet886@gmail.com"
            className="flex items-center gap-2 text-slate-300 hover:text-white"
          >
            <Mail size={18} /> ssamarjeet886@gmail.com
          </a>

          <a
            href="https://www.linkedin.com/in/samarjeet-singh-mehra-bba771333"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-300 hover:text-white"
          >
            <Linkedin size={18} /> LinkedIn
          </a>

          <a
            href="https://github.com/samar817"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-300 hover:text-white"
          >
            <Github size={18} /> GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
