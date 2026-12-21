import { useState, useMemo } from "react";
import "./styles.css";

// Hardcoded roadmap data (updated to include Week 2)
const initialRoadmap = [
  {
    title: "WEEK 1: Python, NumPy, Pandas, Math & First Project",
    description: "Build comfort with Python, NumPy, Pandas, basic plotting. Understand vectors & matrices. End the week with a data visualization project.",
    days: [
      {
        title: "Day 1 (Today)",
        focus: "Python Basics + Jupyter",
        deliverable: "basics.ipynb notebook with 3–5 simple functions.",
        tasks: [
          { title: "Install/setup Jupyter (or use Google Colab)", time: "10 mins", resource: "Google Colab", url: "https://colab.research.google.com", completed: false },
          { title: "Variables, loops, functions", time: "30 mins", resource: "Kaggle Python Course - Intro & Functions", url: "https://www.kaggle.com/learn/python", completed: false },
          { title: "Write a function to check even/odd, sum of squares", time: "30 mins", resource: "Practice in notebook", completed: false }
        ]
      },
      {
        title: "Day 2 (Tomorrow)",
        focus: "NumPy Arrays + Vector Math",
        deliverable: "numpy_basics.ipynb with array operations and visual explanation of dot product.",
        tasks: [
          { title: "NumPy arrays: creation, slicing, operations", time: "30 mins", resource: "Kaggle: Intro to NumPy", url: "https://www.kaggle.com/learn/python", completed: false },
          { title: "Matrix multiplication, dot product", time: "30 mins", resource: "Practice + NumPy Math Notebook", url: "https://numpy.org/doc/stable/user/quickstart.html", completed: false },
          { title: "Watch: What is a Vector (3Blue1Brown)", time: "15 mins", resource: "YouTube", url: "https://youtu.be/fNk_zzaMoSs", completed: false }
        ]
      },
      {
        title: "Day 3",
        focus: "Pandas for Tabular Data",
        deliverable: "data_exploration.ipynb analyzing COVID data (or Titanic).",
        tasks: [
          { title: "Load CSVs, explore data, filtering, groupby", time: "45 mins", resource: "Kaggle: Pandas Course", url: "https://www.kaggle.com/learn/pandas", completed: false },
          { title: "Practice with any public dataset (Titanic, COVID, etc.)", time: "30 mins", resource: "Kaggle Datasets", url: "https://www.kaggle.com/datasets", completed: false }
        ]
      },
      {
        title: "Day 4",
        focus: "Data Visualization",
        deliverable: "visualizations.ipynb showing charts and trends.",
        tasks: [
          { title: "Matplotlib and Seaborn basics", time: "30 mins", resource: "Kaggle: Data Visualization", url: "https://www.kaggle.com/learn/data-visualization", completed: false },
          { title: "Create: bar chart, histogram, line plot from dataset", time: "30–45 mins", resource: "Practice using COVID or any CSV", completed: false }
        ]
      },
      {
        title: "Day 5",
        focus: "Linear Algebra Refresher (Visual + Code)",
        deliverable: "linear_algebra_intro.ipynb — with code & short text cells explaining each operation.",
        tasks: [
          { title: "Vectors, matrices (visual + math)", time: "30 mins", resource: "3Blue1Brown: Essence of Linear Algebra #1–2", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr", completed: false },
          { title: "Code: vector addition, scalar mult, dot product", time: "30 mins", resource: "In Colab notebook", completed: false }
        ]
      },
      {
        title: "Day 6 (Saturday)",
        focus: "Project Build Day — COVID Data Visualizer",
        deliverable: "covid_visualizer.ipynb — publish it on GitHub!",
        tasks: [
          { title: "Load COVID or any CSV with date + stats", time: "20 mins", resource: "Kaggle COVID Dataset", url: "https://www.kaggle.com/datasets/imdevskp/covid-19-in-india", completed: false },
          { title: "Clean + analyze trends (cases, deaths, etc.)", time: "30 mins", resource: "Pandas", completed: false },
          { title: "Plot graphs: time series, bar chart, etc.", time: "45 mins", resource: "Matplotlib/Seaborn", completed: false }
        ]
      },
      {
        title: "Day 7 (Sunday)",
        focus: "Recap + Reflection",
        deliverable: "Push all .ipynb files to GitHub. If you can: Share your visualizations on LinkedIn or Twitter — early visibility helps!",
        tasks: [
          { title: "Revise Python, NumPy, Pandas notes", time: "30 mins", completed: false },
          { title: "Fix/improve project graphs", time: "30 mins", completed: false },
          { title: "Bonus: Write a short blog-style reflection (on Notion/GitHub README)", time: "30 mins", completed: false }
        ]
      }
    ]
  },
  {
    title: "WEEK 2: Intro to Machine Learning + Stats + First Model",
    description: "Understand what ML is, and its types. Learn statistics essentials for ML (mean, std dev, distributions). Understand model training: data → model → prediction. Build and train your first Linear Regression model from scratch and with Scikit-learn.",
    days: [
      {
        title: "Day 1 (Mon): What is Machine Learning?",
        focus: "Theory & Examples",
        deliverable: "ml_intro_notes.md + basic_classifier.py",
        tasks: [
          { title: "ML Overview: types (supervised, unsupervised, etc.)", time: "20 mins", resource: "Andrew Ng ML Week 1 video", completed: false },
          { title: "Real-life ML Examples + Applications", time: "10 mins", resource: "Look up NVIDIA AI use-cases", url: "https://blogs.nvidia.com/", completed: false },
          { title: "Code: classify numbers >50 as 1, else 0 (threshold-based)", time: "30 mins", resource: "DIY in Python", completed: false }
        ]
      },
      {
        title: "Day 2 (Tue): Statistics for ML",
        focus: "Core Concepts: Mean, Variance, Distributions",
        deliverable: "stats_practice.ipynb",
        tasks: [
          { title: "Learn mean, median, mode, std dev", time: "30 mins", resource: "Khan Academy or StatQuest", completed: false },
          { title: "Code: compute mean, variance, plot histogram for any dataset", time: "30 mins", resource: "Use Python + Matplotlib", completed: false }
        ]
      },
      {
        title: "Day 3 (Wed): Linear Regression Intuition",
        focus: "Regression Theory",
        deliverable: "mse_loss_calc.py",
        tasks: [
          { title: "Watch: Linear Regression Intuition", time: "20 mins", resource: "Andrew Ng’s ML course - Week 2", completed: false },
          { title: "Understand: Loss function, MSE, Gradient Descent (basic idea)", time: "20 mins", resource: "StatQuest video on Linear Regression", completed: false },
          { title: "Code: manually calculate MSE", time: "30 mins", resource: "Python/NumPy", completed: false }
        ]
      },
      {
        title: "Day 4 (Thu): Linear Regression From Scratch",
        focus: "Build Model Without ML Library",
        deliverable: "linear_regression_scratch.ipynb\n✍️ Add: comments + plot loss vs epochs",
        tasks: [
          { title: "Code: linear regression using gradient descent", time: "1–1.5 hrs", resource: "Use synthetic data (e.g., y = 2x + 3)", completed: false }
        ]
      },
      {
        title: "Day 5 (Fri): Linear Regression with Scikit-Learn",
        focus: "First Real Model",
        deliverable: "linreg_sklearn.ipynb",
        tasks: [
          { title: "Learn: train_test_split, model.fit(), model.predict()", time: "30 mins", resource: "Scikit-learn guide: LinearRegression", url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html", completed: false },
          { title: "Train linear model on real dataset (e.g., house prices, height/weight)", time: "45 mins", resource: "Use any open dataset", completed: false }
        ]
      },
      {
        title: "Day 6 (Sat): ML Project – Predict Student Scores",
        focus: "Mini Project: Predict test scores based on study hours",
        deliverable: "student_scores_predictor.ipynb\n🎁 Publish to GitHub, write short README.md",
        tasks: [
          { title: "Use dataset (Hours vs Scores)", time: "15 mins", completed: false },
          { title: "Do full pipeline: Load data → Explore → Train → Predict", time: "1 hr", completed: false },
          { title: "Plot: regression line + residuals", time: "30 mins", completed: false }
        ]
      },
      {
        title: "Day 7 (Sun): Recap + Reflection",
        focus: "Review and strengthen",
        deliverable: "Improved notebooks pushed to GitHub\nShort blog (optional): You can post on Medium or GitHub Pages",
        tasks: [
          { title: "Review: regression, loss, gradient descent", time: "30 mins", completed: false },
          { title: "Add docstrings/comments to your notebooks", time: "30 mins", completed: false },
          { title: "Blog/README: 'What I Learned in My First ML Week'", time: "30 mins", completed: false }
        ]
      }
    ],
    extras: [
      { title: "Try the Linear Regression playground", url: "https://ml-playground.com/" },
      { title: "Watch NVIDIA’s demo on using AI for weather, healthcare, or video enhancement for motivation" }
    ]
  },
  {
    title: "WEEK 3 – Applied ML with Scikit-Learn",
    description: "Learn how to train, validate, and use real models on data using Python's scikit-learn.",
    days: [
      {
        title: "Day 1: Data Preprocessing",
        focus: "Data Preprocessing",
        emoji: "🧹",
        total_time: "60 mins",
        deliverable: "data_cleaning.ipynb",
        tasks: [
          { title: "Watch tutorial on data cleaning and preprocessing", time: "20 mins", resource: "YouTube (e.g., Krish Naik or StatQuest)", points: 10, completed: false },
          { title: "Perform preprocessing (handling nulls, encoding, scaling) on a sample dataset (e.g., Titanic or Iris)", time: "40 mins", resource: "Kaggle Dataset + Notebook", points: 20, completed: false }
        ]
      },
      {
        title: "Day 2: Classification with Scikit-Learn",
        focus: "Classification with Scikit-Learn",
        emoji: "🎯",
        total_time: "75 mins",
        deliverable: "sklearn_classifier.ipynb",
        tasks: [
          { title: "Watch video on how scikit-learn workflow works (fit, predict, score)", time: "15 mins", resource: "YouTube", points: 10, completed: false },
          { title: "Train a Logistic Regression or Decision Tree on Iris or Titanic dataset", time: "60 mins", resource: "Notebook + scikit-learn docs", points: 20, completed: false }
        ]
      },
      {
        title: "Day 3: Evaluation Metrics",
        focus: "Evaluation Metrics",
        emoji: "📊",
        total_time: "60 mins",
        deliverable: "metrics_report.ipynb",
        tasks: [
          { title: "Watch video on classification metrics (accuracy, precision, recall, F1-score)", time: "20 mins", resource: "YouTube", points: 10, completed: false },
          { title: "Apply confusion matrix, classification report on previous day’s model", time: "40 mins", resource: "Notebook", points: 20, completed: false }
        ]
      },
      {
        title: "Day 4: Model Selection + Cross Validation",
        focus: "Model Selection + Cross Validation",
        emoji: "🔁",
        total_time: "75 mins",
        deliverable: "cv_models.ipynb",
        tasks: [
          { title: "Watch explanation of train-test split vs k-fold cross-validation", time: "15 mins", resource: "YouTube", points: 10, completed: false },
          { title: "Try out train_test_split() and cross_val_score() in scikit-learn", time: "60 mins", resource: "Notebook + scikit-learn docs", points: 20, completed: false }
        ]
      },
      {
        title: "Day 5: Project: Predict Titanic Survivors",
        focus: "Project: Predict Titanic Survivors",
        emoji: "🚢",
        total_time: "90 mins",
        deliverable: "titanic_model_project.ipynb",
        tasks: [
          { title: "Combine preprocessing + training + metrics + CV to build a pipeline", time: "90 mins", resource: "Kaggle Titanic Dataset", points: 30, completed: false }
        ]
      }
    ]
  },
  {
    title: "WEEK 4 – Neural Networks & Optimizers (Intro to Deep Learning)",
    description: "Learn how basic neural networks work, how to build them from scratch using PyTorch or TensorFlow, and understand how optimizers like SGD, Adam, and loss functions work.",
    days: [
      {
        title: "Day 1: Intro to Neural Networks",
        focus: "Intro to Neural Networks",
        emoji: "🧠",
        total_time: "70 mins",
        deliverable: "nn_math_notes.md",
        tasks: [
          { title: "Watch explainer video on how neurons and layers work", time: "20 mins", resource: "3Blue1Brown (Neural Networks) or StatQuest", points: 10, completed: false },
          { title: "Write summary of perceptrons, activation functions (ReLU, Sigmoid), forward pass", time: "50 mins", resource: "Markdown Notes", points: 20, completed: false }
        ]
      },
      {
        title: "Day 2: Build Neural Network from Scratch (No Framework)",
        focus: "Build Neural Network from Scratch (No Framework)",
        emoji: "🧮",
        total_time: "90 mins",
        deliverable: "nn_numpy.py",
        tasks: [
          { title: "Implement a 2-layer neural net using only NumPy (no PyTorch/TensorFlow)", time: "90 mins", resource: "YouTube + Notes", points: 30, completed: false }
        ]
      },
      {
        title: "Day 3: Neural Network with PyTorch",
        focus: "Neural Network with PyTorch",
        emoji: "🔥",
        total_time: "75 mins",
        deliverable: "pytorch_nn.ipynb",
        tasks: [
          { title: "Watch PyTorch tutorial (nn.Module, forward(), training loop)", time: "20 mins", resource: "Official PyTorch YouTube or FreeCodeCamp", points: 10, completed: false },
          { title: "Build a basic neural net to classify digits (MNIST)", time: "55 mins", resource: "Notebook + torchvision", points: 20, completed: false }
        ]
      },
      {
        title: "Day 4: Optimizers and Loss Functions",
        focus: "Optimizers and Loss Functions",
        emoji: "⚙️",
        total_time: "70 mins",
        deliverable: "optimizer_comparison.ipynb",
        tasks: [
          { title: "Learn about gradient descent, Adam, SGD optimizers", time: "20 mins", resource: "StatQuest or DeepLizard", points: 10, completed: false },
          { title: "Modify yesterday’s network to try Adam vs SGD and compare loss curves", time: "50 mins", resource: "Notebook", points: 20, completed: false }
        ]
      },
      {
        title: "Day 5: Project: MNIST Digit Classifier",
        focus: "Project: MNIST Digit Classifier",
        emoji: "✍️",
        total_time: "90–120 mins",
        deliverable: "mnist_project.ipynb",
        tasks: [
          { title: "Preprocess MNIST, Build model using PyTorch, Train with Adam, Evaluate with accuracy + confusion matrix, Try dropout or batchnorm if time permits", time: "90–120 mins", resource: "Notebook", points: 30, completed: false }
        ]
      }
    ]
  }
];

export default function App() {
  const [roadmap, setRoadmap] = useState(initialRoadmap);
  const [selectedWeekIdx, setSelectedWeekIdx] = useState(0);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);

  // Mark a task as complete
  function handleToggleTask(weekIdx, dayIdx, taskIdx) {
    setRoadmap(rm => {
      const newRm = JSON.parse(JSON.stringify(rm));
      newRm[weekIdx].days[dayIdx].tasks[taskIdx].completed = !newRm[weekIdx].days[dayIdx].tasks[taskIdx].completed;
      return newRm;
    });
  }

  // Stats computation
  const stats = useMemo(() => {
    let completedTasks = 0, totalTasks = 0;
    let weekStats = roadmap.map(week => {
      let weekCompleted = 0, weekTotal = 0;
      week.days.forEach(day => {
        day.tasks.forEach(task => {
          weekTotal++;
          totalTasks++;
          if (task.completed) {
            weekCompleted++;
            completedTasks++;
          }
        });
      });
      return {
        completed: weekCompleted,
        total: weekTotal,
        percentage: (weekCompleted / weekTotal) * 100
      };
    });
    
    return {
      completedTasks,
      totalTasks,
      pendingTasks: totalTasks - completedTasks,
      completionRate: (completedTasks / totalTasks) * 100,
      weekStats
    };
  }, [roadmap]);

  const week = roadmap[selectedWeekIdx];
  const day = week.days[selectedDayIdx];

  return (
    <main className="min-h-screen bg-[var(--bg-black)] p-4 lg:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header with animated SVG background */}
        <div className="relative mb-8" style={{ minHeight: 180 }}>
          <div className="header-animated-bg">
            <svg width="100%" height="180" viewBox="0 0 1200 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="neonGradient" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00fff7"/>
                  <stop offset="1" stopColor="#00fff7"/>
                </linearGradient>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              {/* Animated wave lines */}
              <polyline points="0,120 200,100 400,130 600,90 800,140 1000,110 1200,120" stroke="url(#neonGradient)" strokeWidth="3" fill="none" filter="url(#glow)">
                <animate attributeName="points" dur="6s" repeatCount="indefinite"
                  values="0,120 200,100 400,130 600,90 800,140 1000,110 1200,120;
                          0,110 200,120 400,100 600,140 800,90 1000,130 1200,110;
                          0,120 200,100 400,130 600,90 800,140 1000,110 1200,120"/>
              </polyline>
              {/* Subtle animated grid lines */}
              {Array.from({ length: 12 }).map((_, i) => (
                <line key={i} x1={i*100} y1="0" x2={i*100} y2="180" stroke="#00fff7" strokeWidth="0.5" className="animated-grid-line" />
              ))}
              {Array.from({ length: 9 }).map((_, i) => (
                <line key={i} x1="0" y1={i*20} x2="1200" y2={i*20} stroke="#00fff7" strokeWidth="0.5" className="animated-grid-line" />
              ))}
            </svg>
          </div>
          <header className="relative z-10 card header-float" style={{ background: "rgba(17,18,26,0.92)", borderColor: "#00fff7", boxShadow: "0 0 32px 0 #00fff733" }}>
            <h1 className="text-4xl font-bold mb-2" style={{ color: "#00fff7", textShadow: "0 0 8px #00fff7, 0 0 16px #00fff7" }}>AI Roadmap</h1>
            <p className="opacity-80 text-white">Track your journey into Machine Learning</p>
          </header>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="gradient-border p-4">
            <div className="text-[var(--neon-blue)] text-sm mb-1">Progress</div>
            <div className="text-2xl font-bold">{stats.completionRate.toFixed(1)}%</div>
            <div className="mt-2 bg-[var(--dark-bg)] rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-[var(--neon-blue)] h-full progress-bar"
                style={{ width: `${stats.completionRate}%` }}
              ></div>
            </div>
          </div>
          <div className="gradient-border p-4">
            <div className="text-[var(--neon-pink)] text-sm mb-1">Completed</div>
            <div className="text-2xl font-bold">{stats.completedTasks}</div>
            <div className="text-sm opacity-60">tasks</div>
          </div>
          <div className="gradient-border p-4">
            <div className="text-[var(--neon-purple)] text-sm mb-1">Pending</div>
            <div className="text-2xl font-bold">{stats.pendingTasks}</div>
            <div className="text-sm opacity-60">tasks</div>
          </div>
          <div className="gradient-border p-4">
            <div className="text-[var(--neon-blue)] text-sm mb-1">Total</div>
            <div className="text-2xl font-bold">{stats.totalTasks}</div>
            <div className="text-sm opacity-60">tasks</div>
          </div>
        </div>

        {/* Weeks List */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-[var(--neon-blue)] neon-text">Roadmap Weeks</h2>
          <div className="grid gap-4">
            {roadmap.map((w, i) => (
              <button
                key={i}
                onClick={() => { setSelectedWeekIdx(i); setSelectedDayIdx(0); }}
                className={`gradient-border p-4 text-left hover-glow transition-all ${
                  selectedWeekIdx === i ? 'border-[var(--neon-blue)]' : ''
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold">{w.title}</div>
                    <div className="text-sm opacity-60 mt-1">{w.description}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[var(--neon-blue)]">
                      {stats.weekStats[i].completed}/{stats.weekStats[i].total}
                    </div>
                    <div className="text-sm opacity-60">
                      {stats.weekStats[i].percentage.toFixed(1)}%
                    </div>
                  </div>
                </div>
                <div className="mt-2 bg-[var(--dark-bg)] rounded-full h-1 overflow-hidden">
                  <div 
                    className="bg-[var(--neon-blue)] h-full progress-bar"
                    style={{ width: `${stats.weekStats[i].percentage}%` }}
                  ></div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Days Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-[var(--neon-pink)] neon-text">Daily Tasks</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            {week.days.map((d, i) => (
              <button
                key={i}
                onClick={() => setSelectedDayIdx(i)}
                className={`gradient-border p-4 text-left hover-glow transition-all ${
                  selectedDayIdx === i ? 'border-[var(--neon-pink)]' : ''
                }`}
              >
                <div className="font-bold">{d.title}</div>
                <div className="text-sm opacity-60 mt-1">{d.focus}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Day Tasks */}
        <div className="gradient-border p-6">
          <h2 className="text-xl font-bold mb-4 text-[var(--neon-purple)] neon-text">
            {day.title}
          </h2>
          <div className="mb-4 opacity-80">{day.focus}</div>
          {day.deliverable && (
            <div className="mb-4 p-3 glass-card rounded-lg">
              <div className="text-sm text-[var(--neon-blue)]">Deliverable</div>
              <div className="mt-1">{day.deliverable}</div>
            </div>
          )}
          <ul className="space-y-3">
            {day.tasks.map((task, i) => (
              <li key={i} className="glass-card p-3 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleTask(selectedWeekIdx, selectedDayIdx, i)}
                  />
                  <span className={task.completed ? "line-through opacity-50" : ""}>
                    <div>{task.title}</div>
                    <div className="flex gap-2 mt-1 text-sm">
                      {task.time && (
                        <span className="text-[var(--neon-blue)]">{task.time}</span>
                      )}
                      {task.resource && (
                        <span className="opacity-60">[{task.resource}]</span>
                      )}
                    </div>
                  </span>
                  {task.url && (
                    <a
                      href={task.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto text-[var(--neon-blue)] hover:underline"
                      onClick={e => e.stopPropagation()}
                    >
                      Link →
                    </a>
                  )}
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Extras */}
        {week.extras && week.extras.length > 0 && (
          <div className="mt-8 glass-card p-6 rounded-xl">
            <h2 className="text-lg font-bold mb-4 text-[var(--neon-blue)]">💡 Extra Resources</h2>
            <ul className="space-y-2">
              {week.extras.map((extra, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="opacity-80">{extra.title}</span>
                  {extra.url && (
                    <a
                      href={extra.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--neon-blue)] hover:underline"
                    >
                      Visit →
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
