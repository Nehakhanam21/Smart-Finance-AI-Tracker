
import { useEffect, useState, useRef } from "react";

// CHART JS


import {
  Chart as ChartJS,
  ArcElement,
  Tooltip as ChartTooltip,
  Legend as ChartLegend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";



import { Pie } from "react-chartjs-2";

// RECHARTS

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Area,
} from "recharts";

// EXCEL + PDF
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// COMPONENTS
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import BarChart from "./components/BarChart";
import PieChart from "./components/PieChart";

// ANIMATION
import { motion } from "framer-motion";

// UI
import CountUp from "react-countup";
import { toast } from "react-toastify";
import { CSVLink } from "react-csv";

// CALENDAR
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./calendar.css";


ChartJS.register(
  ArcElement,
  ChartTooltip,
  ChartLegend
);



function Dashboard({ setToken }) {

  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({});
const [analytics, setAnalytics] = useState([]);
  const [editId, setEditId] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [search] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("latest");

const [budget, setBudget] = useState(

  Number(
    localStorage.getItem("budget")
  ) || 0

);

  const [loading, setLoading] = useState(true);
  const [profileImage, setProfileImage] = useState(null);
const [profilePreview, setProfilePreview] = useState("");
const [username, setUsername] = useState("");
const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [transfer, setTransfer] = useState({
  from: "Bank",
  to: "UPI",
  amount: "",
});

const transactionsPerPage = 5;

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "",
    reminder: "",
    receipt: "",
    account: "Cash",
    
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDate, setSelectedDate] =
  useState(new Date());
const editFormRef = useRef(null);
const [showDeleteModal, setShowDeleteModal] = useState(false); 
const [deleteId, setDeleteId] = useState(null);
  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };
// FETCH DATA
useEffect(() => {

  fetchData();

  

  const savedUsername =
    localStorage.getItem("username");

  if (savedUsername) {
    setUsername(savedUsername);
  }

}, []);

// TODAY DATE
const today =
  new Date().toISOString().split("T")[0];

// TODAY REMINDERS

const todayReminders = transactions.filter(
  (t) =>
    t.reminder === today &&
    !t.reminder_done
);
if (Notification.permission !== "granted") {
  Notification.requestPermission();
}
// REMINDER TOAST
useEffect(() => {

  if (todayReminders.length > 0) {

    toast.dismiss();

    toast.info(
      `You have ${todayReminders.length} reminder(s) today 🔔`
    );

    todayReminders.forEach((t) => {

      new Notification("Finance Reminder 🔔", {
        body: `${t.title} - ₹${t.amount}`,
      });

    });

  }

}, [todayReminders]);
// FETCH FUNCTION
const fetchData = () => {

  setLoading(true);

  // TRANSACTIONS
  fetch("http://127.0.0.1:8000/api/transactions/", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  })
    .then((res) => res.json())
.then((data) => {
  setTransactions(data || []);
});

  // SUMMARY
  fetch("http://127.0.0.1:8000/api/summary/", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  })
    .then((res) => res.json())
    .then((data) => {

  console.log("SUMMARY API:", data);

  setSummary(data || {
    income: 0,
    expense: 0
  });

});

  // ANALYTICS
fetch("http://127.0.0.1:8000/api/analytics/", {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
})
  .then((res) => res.json())
  .then((data) => {

    setAnalytics(data.category || []);

   setLoading(false);
  });


// PROFILE IMAGE
fetch("http://127.0.0.1:8000/api/profile/", {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
})
  .then((res) => res.json())
  .then((data) => {

  console.log(data);

  if (data.profile_image) {

    setProfilePreview(data.profile_image);

  }

});
};
  const handleSubmit = (e) => {

  e.preventDefault();

  const url = editId
    ? `http://127.0.0.1:8000/api/transactions/${editId}/`
    : "http://127.0.0.1:8000/api/transactions/";

  const method = editId ? "PUT" : "POST";

  fetch(url, {

    method: method,

    headers: {
      "Content-Type": "application/json",

      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },

    body: JSON.stringify({
      title: form.title,
      amount: form.amount,
      type: form.type,
      category: form.category,
      account: form.account,
      recurring: form.recurring,
      reminder: form.reminder,
      reminder_done: false,
      receipt: form.receipt,
    }),

  }).then(() => {

    setEditId(null);

    toast.success(
      editId
        ? "Transaction Updated ✅"
        : "Transaction Added Successfully ✅"
    );

    setTimeout(() => {
  fetchData();
}, 500);

  });

};


// EDIT
  const handleEdit = (t) => {

  setForm({
    title: t.title,
    amount: t.amount,
    type: t.type,
    category: t.category,
    account: t.account,
    recurring: t.recurring,
    reminder: t.reminder,
    receipt: t.receipt,
  });

  setEditId(t.id);

  editFormRef.current?.scrollIntoView({
  behavior: "smooth",
});

};
  const handleProfileUpload = async (e) => {

  const file = e.target.files[0];

  if (!file) return;

  const formData = new FormData();

  formData.append(
    "profile_image",
    file
  );

  const response = await fetch(
    "http://127.0.0.1:8000/api/profile/",
    {
      method: "POST",

      headers: {
        Authorization:
          `Bearer ${localStorage.getItem("token")}`,
      },

      body: formData,
    }
  );

  const data = await response.json();

  console.log(data);

  if (data.profile_image) {

    setProfilePreview(
      data.profile_image
    );

    toast.success(
      "Profile photo updated ✅"
    );

  }

};


const startVoiceInput = () => {

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {

    toast.error(
      "Speech Recognition not supported"
    );

    return;

  }

  const recognition =
    new SpeechRecognition();

  recognition.lang = "en-US";

  recognition.start();

  toast.info("Listening... 🎤");

  recognition.onresult = (event) => {

    const speech =
      event.results[0][0].transcript;

    const amountMatch =
      speech.match(/\d+/);

    const amount =
      amountMatch
        ? amountMatch[0]
        : "";

    let category = "Other";

    if (
      speech.toLowerCase().includes("food")
    ) {
      category = "Food";
    }

    if (
      speech.toLowerCase().includes("travel")
    ) {
      category = "Travel";
    }
    if (
      speech.toLowerCase().includes("bill")
    ) {
      category = "bill";
    }
    if (
      speech.toLowerCase().includes("shopping")
    ) {
      category = "Shopping";
    }
let type = "expense";

let title = "Voice Transaction";


// ---------- TYPE DETECTION ----------

if (
  speech.toLowerCase().includes("salary") ||
  speech.toLowerCase().includes("income") ||
  speech.toLowerCase().includes("earned") ||
  speech.toLowerCase().includes("received")
) {

  type = "income";

}

// ---------- CATEGORY + TITLE ----------

const rules = [

  {
    keywords: ["food", "restaurant", "lunch", "dinner"],
    category: "Food",
    title: "Food Expense",
  },

  {
    keywords: ["travel", "uber", "bus", "train"],
    category: "Travel",
    title: "Travel Expense",
  },

  {
    keywords: ["shopping", "clothes", "mall"],
    category: "Shopping",
    title: "Shopping Expense",
  },

  {
    keywords: ["salary", "income"],
    category: "Salary",
    title: "Salary",
  },

  {
    keywords: ["rent"],
    category: "Rent",
    title: "House Rent",
  },

  {
    keywords: ["movie", "netflix", "entertainment"],
    category: "Entertainment",
    title: "Entertainment Expense",
  },

];

rules.forEach((rule) => {

  if (

    rule.keywords.some((word) =>
      speech.toLowerCase().includes(word)
    )

  ) {

    category = rule.category;

    title = rule.title;

  }

});

// ---------- AUTO FORM FILL ----------

setForm({
  ...form,
  title: title,
  amount: amount,
  category: category,
  type: type,
});

};
}
const handleDelete = (id) => {

  if (
    !window.confirm(
      "Are you sure you want to delete this transaction?"
    )
  ) {
    return;
  }

  fetch(
    `http://127.0.0.1:8000/api/transactions/${id}/`,
    {
      method: "DELETE",

      headers: {
        Authorization:
          `Bearer ${localStorage.getItem("token")}`,
      },

    }
  )
    .then(() => {

      toast.success(
        "Transaction Deleted ✅"
      );

      fetchData();

    });

};

const handleTransfer = () => {

  if (
    !transfer.amount ||
    transfer.from === transfer.to
  ) {
    toast.error("Invalid transfer");
    return;
  }

  const amount = Number(transfer.amount);

  const withdrawTransaction = {
  title: `Transfer to ${transfer.to}`,
  amount: amount,
  type: "expense",
  category: "Transfer",
  account: transfer.from,
};

  const depositTransaction = {
    title: `Transfer from ${transfer.from}`,
    amount: amount,
    type: "income",
    category: "Transfer",
    account: transfer.to,
  };

  Promise.all([

    fetch("http://127.0.0.1:8000/api/transactions/", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },

      body: JSON.stringify(withdrawTransaction),
    }),

    fetch("http://127.0.0.1:8000/api/transactions/", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },

      body: JSON.stringify(depositTransaction),
    }),

  ]).then(() => {

    toast.success("Money transferred ✅");

    fetchData();

    setTransfer({
      from: "Bank",
      to: "UPI",
      amount: "",
    });

  });

};
  // EXPORT EXCEL
  const exportToExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(transactions);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Transactions"
    );

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const data = new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
      }
    );

    saveAs(data, "transactions.xlsx");
  };
  // EXPORT PDF
const exportToPDF = () => {

  const doc = new jsPDF();

  doc.text("Finance Transactions", 14, 15);

  autoTable(doc, {

    head: [[
      "Title",
      "Amount",
      "Type",
      "Category",
      "Date"
    ]],

    body: transactions.map((t) => [
      t.title,
      t.amount,
      t.type,
      t.category,
      t.date
    ]),
  });

  doc.save("transactions.pdf");
};

  // PIE CHART
  const chartData = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [
          summary.total_income || 0,
          summary.total_expense || 0,
        ],
        backgroundColor: ["#22c55e", "#ef4444"],
      },
    ],
  };
// TOP CATEGORY
const topCategory =
  analytics?.length > 0
    ? analytics[0].category
    : "No Data";

// SUGGESTED SAVINGS
const suggestedSavings =
  Math.floor((summary.total_expense || 0) * 0.1);
  const remainingBudget =
  budget - (summary.total_expense || 0);
  // RECENT 5 TRANSACTIONS
const recentTransactions =
  [...transactions]
    .sort((a, b) => b.id - a.id)
    .slice(0, 3);
  // FILTER SEARCH
  const filteredTransactions = (transactions || [])

  .filter((t) => {

    const matchesSearch =
      t.title.toLowerCase().includes(
        search.toLowerCase()
      );

    const matchesType =
      filterType === "all"
        ? true
        : t.type === filterType;

    return matchesSearch && matchesType;
  })

  .sort((a, b) => {

    if (sortBy === "latest") {
      return b.id - a.id;
    }

    if (sortBy === "oldest") {
      return a.id - b.id;
    }

    if (sortBy === "highest") {
      return b.amount - a.amount;
    }

    if (sortBy === "lowest") {
      return a.amount - b.amount;
    }

    return 0;
  });

const indexOfLastTransaction =
  currentPage * transactionsPerPage;

const indexOfFirstTransaction =
  indexOfLastTransaction - transactionsPerPage;

const currentTransactions =
  filteredTransactions.slice(
    indexOfFirstTransaction,
    indexOfLastTransaction
  );

const totalPages = Math.ceil(
  filteredTransactions.length /
    transactionsPerPage
);


const budgetExpense =
  Number(summary?.total_expense || 0);

const totalBudget =
  Number(budget || 0);

const budgetUsedPercentage =

  totalBudget > 0

    ? Math.min(
        (budgetExpense / totalBudget) * 100,
        100
      )

    : 0;


  const totalIncome = transactions
  .filter((t) => t.type === "income")
  .reduce(
    (acc, curr) =>
      acc + Number(curr.amount),
    0
  );

const totalExpense = transactions
  .filter((t) => t.type === "expense")
  .reduce(
    (acc, curr) =>
      acc + Number(curr.amount),
    0
  );

const netBalance =
  totalIncome - totalExpense;
  const cashBalance = transactions
  .filter((t) => t.account === "Cash")
  .reduce((acc, curr) => {

    return curr.type === "income"
      ? acc + Number(curr.amount)
      : acc - Number(curr.amount);

  }, 0);

const bankBalance = transactions
  .filter((t) => t.account === "Bank")
  .reduce((acc, curr) => {

    return curr.type === "income"
      ? acc + Number(curr.amount)
      : acc - Number(curr.amount);

  }, 0);

const upiBalance = transactions
  .filter((t) => t.account === "UPI")
  .reduce((acc, curr) => {

    return curr.type === "income"
      ? acc + Number(curr.amount)
      : acc - Number(curr.amount);

  }, 0);
  const currentMonth =
  new Date().getMonth();

const monthlyTransactions =
  transactions.filter((t) => {

    const transactionDate =
      new Date(t.date);

    return (
      transactionDate.getMonth() ===
      currentMonth
    );

  });
  const monthlyIncome =
  monthlyTransactions

    .filter((t) =>
      t.type === "income"
    )

    .reduce(
      (acc, curr) =>
        acc + Number(curr.amount),
      0
    );

const monthlyExpense =
  monthlyTransactions

    .filter((t) =>
      t.type === "expense"
    )

    .reduce(
      (acc, curr) =>
        acc + Number(curr.amount),
      0
    );

const monthlySavings =
  monthlyIncome -
  monthlyExpense;
  

const monthlyChartData = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
].map((month, index) => {

  const monthTransactions = transactions.filter((t) => {

    const transactionDate = new Date(t.date);

    return transactionDate.getMonth() === index;

  });

  const income = monthTransactions
    .filter((t) => t.type === "income")
    .reduce(
      (acc, curr) => acc + Number(curr.amount),
      0
    );

  const expense = monthTransactions
    .filter((t) => t.type === "expense")
    .reduce(
      (acc, curr) => acc + Number(curr.amount),
      0
    );

  return {
    month,
    income,
    expense,
    savings: income - expense,
  };

});
  const selectedDateTransactions =
  transactions.filter((t) => {

    const transactionDate =
      new Date(t.date);

    return (
      transactionDate.toDateString() ===
      selectedDate.toDateString()
    );

  });
  const markReminderDone = (id) => {

  fetch(
    `http://127.0.0.1:8000/api/transactions/${id}/`,
    {
      method: "PATCH",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },

      body: JSON.stringify({
        reminder_done: true,
      }),
    }
  )
  .then(() => {

    toast.success("Reminder marked as paid ✅");

    fetchData();

  });

};


const predictionData = {

  labels: analytics.map(
    (a) => a.category
  ),

  datasets: [

    {
      label: "Actual Expense",

      data: analytics.map(
        (a) => a.total
      ),

      borderColor: "#3b82f6",

      backgroundColor: "#3b82f6",
    },

    {
      label: "Predicted Expense",

      data: analytics.map(
        (a) =>
          Number(a.total) +
          Math.floor(Math.random() * 500)
      ),

      borderColor: "#ef4444",

      backgroundColor: "#ef4444",

      borderDash: [5, 5],
    },

  ],

};


// TODAY REMINDERS

if (loading) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-[#0f172a]">
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}


return (
  <div
    className={
      darkMode
        ? "flex bg-[#0f172a] min-h-screen text-white"
        : "flex bg-gray-100 min-h-screen text-black"
    }
  >

      {/* SIDEBAR */}
     

<div
  className={`
    fixed top-0 left-0 h-full z-40
    bg-[#111827]
    transition-transform duration-300
    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
  `}
>
<Sidebar
  handleLogout={handleLogout}
  closeSidebar={() =>
    setSidebarOpen(false)
  }
/>

</div>

{/* OVERLAY */}

{sidebarOpen && (

  <div
    className="
      fixed inset-0
      bg-black/40
      backdrop-blur-sm
      transition-all duration-300
      z-30
    "

    onClick={() =>
      setSidebarOpen(false)
    }
  />

)}

      {/* MAIN */}
      <div className="flex-1 p-3 md:p-6 overflow-x-hidden">
        {/* NAVBAR */}
        <Navbar
  handleLogout={handleLogout}
  setTransactions={setTransactions}
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>

{/* MOBILE MENU BUTTON */}


<button
  className="block fixed top-4 left-4 z-[9999] bg-black-600 text-white px-4 py-2 rounded-lg shadow-lg"

  onClick={() =>
    setSidebarOpen(!sidebarOpen)
  }
>
  ☰
</button>

       
<div className="flex items-center gap-4 mb-8">

  <label className="cursor-pointer">

    <input
      type="file"
      className="hidden"
      onChange={handleProfileUpload}
    />

    <img
      src={
        profilePreview ||
        "https://cdn-icons-png.flaticon.com/512/149/149071.png"
      }
      alt="profile"
      className="w-20 h-20 rounded-full object-cover border-4 border-black-500"
    />

  </label>

  <div>
<h2 className="text-2xl font-bold">
  Welcome, {username} 
</h2>
    <p className="text-gray-400">
      Manage your finances smartly
    </p>

  </div>
</div>

        {/* SEARCH */}
        <div id="dashboard">

        </div>

        {/* SUMMARY CARDS */}
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6 mb-8">
  {/* BALANCE */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="bg-gradient-to-r from-gray-500 to-blue-600 p-6 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
  >
    <h2 className="text-lg text-gray-200">
      Total Balance
    </h2>

    <p className="text-3xl font-bold mt-3">
      ₹ {(summary.total_income || 0) - (summary.total_expense || 0)}
    </p>
  </motion.div>

  {/* INCOME */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    className="bg-gradient-to-r from-pink-400 to-green-600 p-6 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
  >
    <h2 className="text-lg text-gray-200">
      Total Income
    </h2>

    <p className="text-3xl font-bold mt-3">
      ₹
<CountUp
  end={summary.total_income || 0}
  duration={2}
/>
    </p>
  </motion.div>

  {/* EXPENSE */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9 }}
    className="bg-gradient-to-r from-gray-400 to-red-600 p-6 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
  >
    <h2 className="text-lg text-gray-200">
      Total Expense
    </h2>

    <p className="text-3xl font-bold mt-3">
      ₹ {summary.total_expense || 0}
    </p>
  </motion.div>

  {/* SAVINGS */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.1 }}
    className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
  >
    <h2 className="text-lg text-gray-200">
      Savings
    </h2>

    <p className="text-3xl font-bold mt-3">
      ₹ {suggestedSavings}
    </p>
  </motion.div>

  {/* TOTAL TRANSACTIONS */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.3 }}
    className="bg-gradient-to-r from-cyan-400 to-yellow-500 p-6 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
  >
    <h2 className="text-lg text-gray-200">
      Transactions
    </h2>

    <p className="text-3xl font-bold mt-3">
      {transactions?.length || 0}
    </p>
  </motion.div>
  {/* REMAINING BUDGET */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.5 }}
  className="bg-gradient-to-r from-orange-400 to-pink-500 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
>

  <h2 className="text-lg text-gray-200">
    Remaining Budget
  </h2>

  <p className="text-3xl font-bold mt-3">
   ₹ {(Number(budget) || 0) - (summary.total_expense || 0)}
  </p>

</motion.div>
{Number(budget) > 0 &&
 summary.total_expense > Number(budget) && (

 
<div className="bg-red-500 text-white p-4 rounded-2xl mb-6 shadow-lg">

  🚨 Budget Alert!

  <p className="mt-2 font-semibold">

    You exceeded your budget by ₹
    {Math.abs(remainingBudget)}

  </p>

</div>


)}

</div>
{/* ALERTS */}
{remainingBudget < 0 && (

  <div className="bg-red-500 text-white p-4 rounded-2xl shadow-lg mb-6">

    ⚠ You exceeded your budget by ₹ {Math.abs(remainingBudget)}

  </div>

)}

{remainingBudget >= 0 && remainingBudget < 5000 && (

  <div className="bg-yellow-500 text-black p-4 rounded-2xl shadow-lg mb-6">

    ⚠ Only ₹ {remainingBudget} left in your budget

  </div>

)}
{/* REMINDER ALERTS */}
{todayReminders.length > 0 && (

  <div className="bg-yellow-400 text-black p-5 rounded-2xl shadow-lg mb-8">

    <h2 className="text-2xl font-bold mb-3">
      🔔 Today's Reminders
    </h2>

    <div className="space-y-3">

      {todayReminders.map((t) => (

        <div
          key={t.id}
          className="bg-white p-4 rounded-xl flex justify-between items-center"
        >

          <div>

            <h3 className="font-bold">
              {t.title}
            </h3>

            <p className="text-sm text-gray-600">
              {t.category}
            </p>

          </div>

          <div className="flex flex-col items-end gap-2">

  <div className="font-bold">
    ₹ {t.amount}
  </div>

  <button
    onClick={() => markReminderDone(t.id)}
    className="bg-green-500 text-white px-3 py-1 rounded-lg"
  >
    Paid
  </button>

</div>

        </div>

      ))}

    </div>

  </div>

)}
      
{/* AI INSIGHTS */}

<div
  className={
    darkMode

      ? "bg-gradient-to-br from-[#312e81] via-[#4c1d95] to-[#0f172a] p-6 rounded-3xl shadow-2xl border border-purple-700 mb-8 text-white"

      : "bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-3xl shadow-2xl mb-8 text-white"
  }
>

  {/* HEADER */}

  <div className="flex items-center justify-between mb-8">

    <h2 className="text-3xl font-bold">
      🤖 AI Insights
    </h2>

    <span className="bg-white/10 px-4 py-1 rounded-full text-sm font-semibold backdrop-blur-lg">
      Smart Analytics
    </span>

  </div>

  {/* INSIGHTS */}

  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

    {/* TOP CATEGORY */}

    <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/10 hover:scale-105 transition-all duration-300">

      <p className="text-lg">
        💸 Highest Spending
      </p>

      <h3 className="text-2xl font-bold mt-3">
        {topCategory}
      </h3>

    </div>

    {/* SAVINGS */}

    <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/10 hover:scale-105 transition-all duration-300">

      <p className="text-lg">
        💰 Suggested Savings
      </p>

      <h3 className="text-2xl font-bold mt-3">
        ₹ {suggestedSavings}
      </h3>

    </div>

    {/* FINANCIAL HEALTH */}

    <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/10 hover:scale-105 transition-all duration-300">

      <p className="text-lg mb-3">
        📈 Financial Health
      </p>

      {monthlyExpense > monthlyIncome ? (

        <span className="text-red-300 font-semibold">

          ⚠️ Spending exceeds income

        </span>

      ) : (

        <span className="text-green-300 font-semibold">

          ✅ Finances look healthy

        </span>

      )}

    </div>

    {/* MONTHLY BALANCE */}

    <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/10 hover:scale-105 transition-all duration-300">

      <p className="text-lg">
        📊 Monthly Balance
      </p>

      <h3 className="text-2xl font-bold mt-3">

        ₹ {monthlyIncome - monthlyExpense}

      </h3>

    </div>

  </div>

</div>

        
{/* CATEGORY BREAKDOWN */}

<div
  className={
    darkMode

      ? "bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-6 rounded-3xl shadow-2xl border border-gray-700 mb-8 text-white"

      : "bg-white p-6 rounded-3xl shadow-2xl border border-gray-200 mb-8 text-black"
  }
>

  {/* HEADER */}

  <div className="flex items-center justify-between mb-6">

    <h2 className="text-2xl font-bold">
      📊 Expense Categories
    </h2>

    <span className="bg-blue-500/20 text-blue-400 px-4 py-1 rounded-full text-sm font-semibold">
      Breakdown
    </span>

  </div>

  {/* CATEGORY LIST */}

  <div className="space-y-6">

    {analytics?.map((item, index) => {

      const percent =

        summary?.total_expense > 0

          ? Math.floor(
              (item.total /
                summary.total_expense) * 100
            )

          : 0;

      return (

        <div
          key={index}

          className={
            darkMode

              ? "bg-[#1e293b] p-4 rounded-2xl shadow-lg"

              : "bg-gray-50 p-4 rounded-2xl shadow-md"
          }
        >

          {/* TOP */}

          <div className="flex justify-between items-center mb-3">

            <span className="font-semibold text-lg">
              {item.category}
            </span>

            <span
              className={
                darkMode
                  ? "text-cyan-400 font-bold"
                  : "text-blue-600 font-bold"
              }
            >
              {percent}%
            </span>

          </div>

          {/* PROGRESS BAR */}

          <div
            className={
              darkMode

                ? "w-full bg-gray-700 rounded-full h-4 overflow-hidden"

                : "w-full bg-gray-200 rounded-full h-4 overflow-hidden"
            }
          >

            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-4 rounded-full transition-all duration-700"

              style={{
                width: `${percent}%`,
              }}
            ></div>

          </div>

          {/* AMOUNT */}

          <p
            className={
              darkMode
                ? "mt-3 text-gray-300"
                : "mt-3 text-gray-600"
            }
          >

            ₹ {item.total}

          </p>

        </div>

      );

    })}

  </div>

</div>

        {/* CHARTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

          {/* PIE */}
          <div className={
  darkMode
    ? "bg-[#1e293b] text-white p-6 rounded-2xl shadow-lg"
    : "bg-white text-black p-6 rounded-2xl shadow-lg"
}>

  <h3 className="text-center text-xl font-semibold mb-4 text-white">
    Financial Overview
  </h3>

  <div className="w-64 mx-auto">

    <Pie data={chartData} />

  </div>

</div>


<div
  className={
    darkMode
      ? "bg-gray-800 p-6 rounded-2xl shadow-lg text-white"
      : "bg-white p-6 rounded-2xl shadow-lg text-black"
  }
>

  <h2 className="text-2xl font-bold mb-6">
    Monthly Report 📅
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

    {/* MONTHLY INCOME */}

    <div
      className={
        darkMode
          ? "bg-green-900/40 p-5 rounded-2xl"
          : "bg-green-100 p-5 rounded-2xl"
      }
    >

      <h3 className="text-lg">
        Monthly Income
      </h3>

      <p className="text-3xl font-bold text-green-500 mt-2">

        ₹ {summary?.total_income || 0}

      </p>

    </div>

    {/* MONTHLY EXPENSE */}

    <div
      className={
        darkMode
          ? "bg-red-900/40 p-5 rounded-2xl"
          : "bg-red-100 p-5 rounded-2xl"
      }
    >

      <h3 className="text-lg">
        Monthly Expense
      </h3>

      <p className="text-3xl font-bold text-red-500 mt-2">

        ₹ {summary?.total_expense || 0}

      </p>

    </div>

    {/* MONTHLY SAVINGS */}

    <div
      className={
        darkMode
          ? "bg-blue-900/40 p-5 rounded-2xl"
          : "bg-blue-100 p-5 rounded-2xl"
      }
    >

      <h3 className="text-lg">
        Monthly Savings
      </h3>

      <p className="text-3xl font-bold text-blue-500 mt-2">

        ₹ {
          (summary?.total_income || 0) -
          (summary?.total_expense || 0)
        }

      </p>

    </div>

  </div>



          {/* BAR */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <BarChart analytics={analytics} />
            

              </div>

        </div>

<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-">
             
            
<PieChart
  analytics={analytics}
  darkMode={darkMode}
/>

              </div>        
<div
  className={
    darkMode
      ? "bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-6 rounded-3xl shadow-2xl border border-gray-700"
      : "bg-white p-6 rounded-3xl shadow-2xl border border-gray-200"
  }
>

  <div className="flex items-center justify-between mb-6">

    <h2
      className={
        darkMode
          ? "text-2xl font-bold text-white"
          : "text-2xl font-bold text-black"
      }
    >
      📈 AI Expense Prediction
    </h2>

    <span className="bg-purple-500/20 text-purple-400 px-4 py-1 rounded-full text-sm font-semibold">
      AI Forecast
    </span>

  </div>

  <div className="h-[420px] w-full">

    <ResponsiveContainer
      width="100%"
      height="100%"
    >

      <LineChart
        data={predictionData.labels.map(
          (label, index) => ({
            name: label,

            actual:
              predictionData.datasets[0]
                .data[index],

            predicted:
              predictionData.datasets[1]
                .data[index],
          })
        )}
      >

        <defs>

          {/* BLUE GRADIENT */}

          <linearGradient
            id="actualGradient"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >

            <stop
              offset="5%"
              stopColor="#3b82f6"
              stopOpacity={0.5}
            />

            <stop
              offset="95%"
              stopColor="#3b82f6"
              stopOpacity={0}
            />

          </linearGradient>

          {/* RED GRADIENT */}

          <linearGradient
            id="predictGradient"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >

            <stop
              offset="5%"
              stopColor="#ef4444"
              stopOpacity={0.4}
            />

            <stop
              offset="95%"
              stopColor="#ef4444"
              stopOpacity={0}
            />

          </linearGradient>

        </defs>

        <CartesianGrid
          strokeDasharray="3 3"
          stroke={
            darkMode
              ? "#334155"
              : "#e5e7eb"
          }
        />

        <XAxis
          dataKey="name"
          stroke={
            darkMode
              ? "#cbd5e1"
              : "#374151"
          }
        />

        <YAxis
          stroke={
            darkMode
              ? "#cbd5e1"
              : "#374151"
          }
        />

        <Tooltip
          contentStyle={{
            backgroundColor: darkMode
              ? "#1e293b"
              : "#ffffff",

            borderRadius: "12px",

            border: "none",
          }}
        />

        <Legend />

        {/* ACTUAL EXPENSE */}

        <Area
          type="monotone"
          dataKey="actual"
          stroke="#3b82f6"
          fillOpacity={1}
          fill="url(#actualGradient)"
        />

        <Line
          type="monotone"
          dataKey="actual"
          stroke="#3b82f6"
          strokeWidth={4}
          dot={{
            r: 5,
            strokeWidth: 2,
          }}
          activeDot={{
            r: 8,
          }}
        />

        {/* AI PREDICTED */}

        <Area
          type="monotone"
          dataKey="predicted"
          stroke="#ef4444"
          fillOpacity={1}
          fill="url(#predictGradient)"
        />

        <Line
          type="monotone"
          dataKey="predicted"
          stroke="#ef4444"
          strokeWidth={4}
          strokeDasharray="8 8"
          dot={{
            r: 5,
            strokeWidth: 2,
          }}
        />

      </LineChart>

    </ResponsiveContainer>

  </div>

</div>

  {/* MONTHLY ANALYTICS */}

<div id="analytics">

<div
  className={
    darkMode

      ? "bg-[#1e293b] text-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300"

      : "bg-white text-black p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300"
  }
>

  
    <h2 className="text-2xl font-bold text-white mb-6">
      📉 Monthly Analytics
    </h2>

    <div className="h-[250px]">

      <ResponsiveContainer width="100%" height="100%">


<LineChart
  data={monthlyChartData}
  margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />
           <Legend />
          <Tooltip />
         

          <Line
            type="monotone"
            dataKey="income"
            stroke="#22c55e"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="expense"
            stroke="#ef4444"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="savings"
            stroke="#3b82f6"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>
</div>
    </div>

  </div>

</div>

{/* CALENDAR SECTION */}

<div className="backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-3xl shadow-2xl mb-8 text-white">

  <h2 className="text-3xl font-bold mb-8">
    📅 Transaction Calendar
  </h2>

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

    {/* LEFT SIDE → CALENDAR */}

    <div className="flex flex-col items-center">

      {/* CALENDAR BOX */}

      <div className="bg-white text-black p-4 rounded-3xl shadow-xl">

        <Calendar
          onChange={setSelectedDate}
          value={selectedDate}

          tileContent={({ date, view }) => {

            if (view === "month") {

              const hasTransaction =
                transactions.some((t) => {

                  const transactionDate =
                    new Date(t.date);

                  return (
                    transactionDate.toDateString() ===
                    date.toDateString()
                  );

                });

              return hasTransaction ? (

                <div className="flex justify-center mt-1">

                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>

                </div>

              ) : null;

            }

          }}
        />

      </div>

      {/* SELECTED DATE */}

      <div className="mt-6 text-center">

        <p className="text-lg font-semibold">
          Selected Date
        </p>

        <p className="text-2xl font-bold mt-2 text-cyan-300">

          {selectedDate.toDateString()}

        </p>

      </div>

    </div>

    {/* RIGHT SIDE → TRANSACTIONS */}

    <div>

      <h3 className="text-2xl font-bold mb-6">

        Transactions on

        {" "}

        {selectedDate.toDateString()}

      </h3>

      {selectedDateTransactions.length === 0 ? (

        <div className="bg-[#1e293b] p-6 rounded-2xl text-center text-gray-400 shadow-lg">

          No transactions on this date.

        </div>

      ) : (

        <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">

          {selectedDateTransactions.map((t) => (

            <div
              key={t.id}

              className="bg-[#1e293b] text-white p-4 rounded-2xl flex justify-between items-center hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
            >

              {/* LEFT */}

              <div>

                <h4 className="font-bold text-lg">
                  {t.title}
                </h4>

                <p className="text-sm text-gray-300">
                  {t.category}
                </p>

              </div>

              {/* RIGHT */}

              <div
                className={
                  t.type === "income"

                    ? "text-green-400 font-bold text-lg"

                    : "text-red-400 font-bold text-lg"
                }
              >

                ₹ {t.amount}

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  </div>

</div>

        {/* ADD TRANSACTION */}
<div
  ref={editFormRef}
  className="bg-gray p-6 rounded-2xl shadow-lg mb-8 text-white"
>

  <h3 className="text-2xl font-bold mb-6">
    {editId ? "✏ Edit Transaction" : "➕ Add Transaction"}
  </h3>

  <form
    onSubmit={handleSubmit}
    className="grid grid-cols-1 md:grid-cols-2 gap-4"
  >

 
{/* TITLE */}

<input
  type="text"

  placeholder="Enter Title"

  value={form.title}

  onChange={(e) =>
    setForm({
      ...form,
      title: e.target.value,
    })
  }

  className={
    darkMode

      ? "p-3 rounded-xl border border-gray-600 bg-[#1e293b] text-white placeholder-gray-400 outline-none"

      : "p-3 rounded-xl border border-gray-300 bg-white text-black placeholder-gray-500 outline-none"
  }
/>

{/* AMOUNT */}

<input
  type="number"

  placeholder="Enter Amount"

  value={form.amount}

  onChange={(e) =>
    setForm({
      ...form,
      amount: e.target.value,
    })
  }

  className={
    darkMode

      ? "p-3 rounded-xl border border-gray-600 bg-[#1e293b] text-white placeholder-gray-400 outline-none"

      : "p-3 rounded-xl border border-gray-300 bg-white text-black placeholder-gray-500 outline-none"
  }
/>

    
{/* TYPE */}

<select
  value={form.type}

  onChange={(e) =>
    setForm({
      ...form,
      type: e.target.value,
    })
  }

  className={
    darkMode

      ? "p-3 rounded-xl border border-gray-600 bg-[#1e293b] text-white outline-none"

      : "p-3 rounded-xl border border-gray-300 bg-white text-black outline-none"
  }
>

  <option value="income">
    💰 Income
  </option>

  <option value="expense">
    💸 Expense
  </option>

</select>


{/* CATEGORY */}
<select
  value={form.category}

  onChange={(e) =>
    setForm({
      ...form,
      category: e.target.value,
    })
  }

  className={
    darkMode

      ? "p-3 rounded-xl border border-gray-600 bg-[#1e293b] text-white outline-none"

      : "p-3 rounded-xl border border-gray-300 bg-white text-black outline-none"
  }
>

  <option value="">
    Select Category
  </option>

  <option value="Food">
    🍔 Food
  </option>

  <option value="Shopping">
    🛍 Shopping
  </option>

  <option value="Travel">
    ✈ Travel
  </option>

  <option value="Bills">
    💡 Bills
  </option>

  <option value="Entertainment">
    🎬 Entertainment
  </option>

  <option value="Salary">
    💰 Salary
  </option>

  <option value="Health">
    🏥 Health
  </option>

  <option value="Education">
    📚 Education
  </option>

  <option value="Investment">
    📈 Investment
  </option>

  <option value="Other">
    📦 Other
  </option>

</select>

{/* RECURRING */}

<div
  className={
    darkMode

      ? "flex items-center gap-3 mt-2 bg-[#1e293b] p-4 rounded-2xl border border-gray-700"

      : "flex items-center gap-3 mt-2 bg-gray-100 p-4 rounded-2xl border border-gray-200"
  }
>

  <input
    type="checkbox"

    checked={form.recurring}

    onChange={(e) =>
      setForm({
        ...form,
        recurring: e.target.checked,
      })
    }

    className="w-5 h-5 accent-blue-500"
  />

  <label className="font-semibold">
    🔁 Recurring Transaction
  </label>

</div>

{/* REMINDER */}

<div>

  <label className="font-semibold block mb-2">
    ⏰ Reminder Date
  </label>

  <input
    type="date"

    value={form.reminder}

    onChange={(e) =>
      setForm({
        ...form,
        reminder: e.target.value,
      })
    }

    className={
      darkMode

        ? "w-full p-3 rounded-xl border border-gray-600 bg-[#1e293b] text-white outline-none"

        : "w-full p-3 rounded-xl border border-gray-300 bg-white text-black outline-none"
    }
  />

</div>

{/* RECEIPT */}

<div>

  <label className="font-semibold block mb-2">
    📷 Upload Receipt
  </label>

  <input
    type="file"

    accept="image/*"

    onChange={(e) => {

      const file = e.target.files[0];

      if (!file) return;

      const reader = new FileReader();

      reader.onloadend = () => {

        setForm({
          ...form,
          receipt: reader.result,
        });

      };

      reader.readAsDataURL(file);

    }}

    className={
      darkMode

        ? "w-full p-3 rounded-xl border border-gray-600 bg-[#1e293b] text-white"

        : "w-full p-3 rounded-xl border border-gray-300 bg-white text-black"
    }
  />

  {form.receipt && (

    <div className="mt-5 flex justify-center">

      <img
        src={form.receipt}

        alt="preview"

        className="w-40 h-40 object-cover rounded-2xl border-4 border-blue-500 shadow-2xl hover:scale-105 transition-all duration-300"
      />

    </div>

  )}

</div>


<select
  value={form.account}

  onChange={(e) =>
    setForm({
      ...form,
      account: e.target.value,
    })
  }

  className={
    darkMode

      ? "p-3 rounded-xl border border-gray-600 bg-[#1e293b] text-white outline-none"

      : "p-3 rounded-xl border border-gray-300 bg-white text-black outline-none"
  }
>

  <option value="Cash">
    💵 Cash
  </option>

  <option value="Bank">
    🏦 Bank
  </option>

  <option value="UPI">
    📱 UPI
  </option>

</select>

    {/* BUTTON */}
    <button
      type="submit"
      className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl shadow mt-2"
    >
      {editId ? "Update Transaction" : "Add Transaction"}
      
    </button>
<button
  type="button"
  onClick={startVoiceInput}
  className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-xl mt-4"
>
  🎤 Voice Input
</button>
  </form>



{/* MONTHLY BUDGET */}

<div className="mt-6">

  <label className="block mb-3 font-semibold text-lg">
    💰 Monthly Budget
  </label>

  <input
    type="number"

    placeholder="Set Monthly Budget"

    value={budget}

    onChange={(e) => {

      const value =
        Number(e.target.value);

      setBudget(value);

      localStorage.setItem(
        "budget",
        value
      );

    }}

    className={
      darkMode

        ? "w-full p-4 rounded-2xl border border-gray-600 bg-[#1e293b] text-white placeholder-gray-400 outline-none shadow-lg"

        : "w-full p-4 rounded-2xl border border-gray-300 bg-white text-black placeholder-gray-500 outline-none shadow-lg"
    }
  />

  {/* WARNING */}

  {summary?.total_expense >
    Number(budget) && (

    <div className="mt-4 bg-gradient-to-r from-red-500 to-red-600 text-white p-4 rounded-2xl shadow-2xl animate-pulse">

      ⚠ Budget Exceeded!

    </div>

  )}

</div>
</div>

<div
  className={
    darkMode

      ? "bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-6 rounded-3xl shadow-2xl border border-gray-700 mb-8 text-white"

      : "bg-white p-6 rounded-3xl shadow-2xl border border-gray-200 mb-8 text-black"
  }
>

  {/* HEADER */}

  <div className="flex items-center justify-between mb-6">

    <h2 className="text-2xl font-bold">
      💸 Transfer Money
    </h2>

    <span className="bg-purple-500/20 text-purple-400 px-4 py-1 rounded-full text-sm font-semibold">
      Secure Transfer
    </span>

  </div>

  {/* FORM */}

  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

    {/* FROM */}

    <select
      value={transfer.from}

      onChange={(e) =>
        setTransfer({
          ...transfer,
          from: e.target.value,
        })
      }

      className={
        darkMode

          ? "p-3 rounded-2xl border border-gray-600 bg-[#1e293b] text-white outline-none"

          : "p-3 rounded-2xl border border-gray-300 bg-white text-black outline-none"
      }
    >

      <option value="Cash">
        💵 Cash
      </option>

      <option value="Bank">
        🏦 Bank
      </option>

      <option value="UPI">
        📱 UPI
      </option>

    </select>

    {/* TO */}

    <select
      value={transfer.to}

      onChange={(e) =>
        setTransfer({
          ...transfer,
          to: e.target.value,
        })
      }

      className={
        darkMode

          ? "p-3 rounded-2xl border border-gray-600 bg-[#1e293b] text-white outline-none"

          : "p-3 rounded-2xl border border-gray-300 bg-white text-black outline-none"
      }
    >

      <option value="Cash">
        💵 Cash
      </option>

      <option value="Bank">
        🏦 Bank
      </option>

      <option value="UPI">
        📱 UPI
      </option>

    </select>

    {/* AMOUNT */}

    <input
      type="number"

      placeholder="Enter Amount"

      value={transfer.amount}

      onChange={(e) =>
        setTransfer({
          ...transfer,
          amount: e.target.value,
        })
      }

      className={
        darkMode

          ? "p-3 rounded-2xl border border-gray-600 bg-[#1e293b] text-white placeholder-gray-400 outline-none"

          : "p-3 rounded-2xl border border-gray-300 bg-white text-black placeholder-gray-500 outline-none"
      }
    />

    {/* BUTTON */}

    <button
      onClick={handleTransfer}

      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition-all duration-300 text-white rounded-2xl shadow-xl font-semibold"
    >

      🔄 Transfer

    </button>

  </div>


</div>
        
{/* RECENT ACTIVITY */}
<div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg mb-8">

  <h2 className="text-2xl font-bold mb-6">
    ⏳ Recent Activity
  </h2>

  <div className="space-y-5">

    {recentTransactions.map((t) => (

      <div
        key={t.id}
        className="flex items-center gap-4"
      >

        <div
          className={
            t.type === "income"
              ? "bg-green-500 w-4 h-4 rounded-full"
              : "bg-red-500 w-4 h-4 rounded-full"
          }
        ></div>

        <div>

          <p className="font-semibold">
            {t.title}
          </p>

          <p className="text-gray-400 text-sm">
            ₹ {t.amount} • {t.category}
          </p>

        </div>

      </div>

    ))}

  </div>
</div>



{/* MONTHLY BUDGET USAGE */}

<div
  className={
    darkMode

      ? "bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-6 rounded-3xl shadow-2xl border border-gray-700 mb-8 text-white"

      : "bg-white p-6 rounded-3xl shadow-2xl border border-gray-200 mb-8 text-black"
  }
>

  {/* CALCULATIONS */}

  {(() => {

    const budgetExpense = 
    Number(summary?.total_expense || 0);

    const totalBudget =
      Number(budget || 0);

    const budgetUsedPercentage =

      totalBudget > 0

        ? Math.min(
            (budgetExpense / totalBudget) * 100
          )

        : 0;

    return (

      <>

        {/* HEADER */}

        <div className="flex justify-between items-center mb-4">

          <h2 className="text-2xl font-bold">
            💰 Monthly Budget Usage
          </h2>

<span
  className={
    budgetUsedPercentage > 80

      ? "bg-red-500/20 text-red-400 px-4 py-1 rounded-full font-semibold"

      : "bg-green-500/20 text-green-400 px-4 py-1 rounded-full font-semibold"
  }
>

  {
    Math.min(
      budgetUsedPercentage,
      100
    ).toFixed(0)
  }%

</span>



        </div>

        {/* PROGRESS BAR */}

        <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-5 overflow-hidden">

          <div
            className={
              budgetUsedPercentage > 80

                ? "bg-gradient-to-r from-red-400 to-red-600 h-5 rounded-full transition-all duration-700"

                : "bg-gradient-to-r from-green-400 to-green-600 h-5 rounded-full transition-all duration-700"
            }

            style={{
              width: `${budgetUsedPercentage || 0}%`,
            }}
          ></div>

        </div>

        {/* TEXT */}

        <p
          className={
            darkMode
              ? "mt-4 text-gray-300"
              : "mt-4 text-gray-600"
          }
        >

          ₹ {budgetExpense}

          {" "}spent from ₹ {totalBudget}

        </p>

        {/* WARNING */}

        {totalBudget > 0 &&
          budgetUsedPercentage >= 100 && (

          <div className="mt-4 bg-red-500 text-white p-3 rounded-2xl shadow-lg">

            ⚠ Budget Exceeded!

          </div>

        )}

      </>

    );

  })()}

</div>

{/* transfer */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

  <div className="bg-green-500 text-white p-6 rounded-2xl shadow-lg">

    <h2 className="text-lg">
      💵 Cash Wallet
    </h2>

    <p className="text-3xl font-bold mt-2">
      ₹ {cashBalance}
    </p>

  </div>

  <div className="bg-blue-500 text-white p-6 rounded-2xl shadow-lg">

    <h2 className="text-lg">
      🏦 Bank Balance
    </h2>

    <p className="text-3xl font-bold mt-2">
      ₹ {bankBalance}
    </p>

  </div>

  <div className="bg-purple-500 text-white p-6 rounded-2xl shadow-lg">

    <h2 className="text-lg">
      📱 UPI Balance
    </h2>

    <p className="text-3xl font-bold mt-2">
      ₹ {upiBalance}
    </p>

  </div>
</div>
        
{/* TRANSACTIONS */}
        
<div id="transactions">
        <div className="bg-gray p-6 rounded-2xl shadow-lg overflow-x-auto text-black min-w-[900px]">
          <div className="flex gap-4 mb-4">
            <select
  value={filterType}
  onChange={(e) =>
    setFilterType(e.target.value)
  }
  className="border px-4 py-2 rounded-xl"
>

  <option value="all">
    All
  </option>

  <option value="income">
    Income
  </option>

  <option value="expense">
    Expense
  </option>

</select>
<select
  value={sortBy}
  onChange={(e) =>
    setSortBy(e.target.value)
  }
  className="border px-4 py-2 rounded-xl"
>

  <option value="latest">
    Latest
  </option>

  <option value="oldest">
    Oldest
  </option>

  <option value="highest">
    Highest Amount
  </option>

  <option value="lowest">
    Lowest Amount
  </option>

</select>

            <button
              onClick={exportToExcel}
              className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl shadow-lg"
            >
              
              Export Excel
            </button>

            <button
  onClick={exportToPDF}
  className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl shadow-lg"
>
  Export PDF
</button>

  <CSVLink
    data={transactions}
    filename="transactions.csv"
    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl shadow-lg"
  >
    Export CSV
  </CSVLink>

             </div>
          </div>
          


{/* MAIN TABLE TITLE */}
<h3 className="text-2xl font-bold mb-4">
  📋 Recent Transactions
</h3>

          <table className="w-full min-w-[900px] border-separate border-spacing-y-3">
            <thead>
              <tr className="border-b text-left">
                <th className="py-3">Title</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Category</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              

{filteredTransactions.length === 0 ? (

  <tr>
    <td
      colSpan="6"
      className="text-center py-10 text-black-400 text-xl"
    >
      No Transactions Found 🚀
    </td>
  </tr>

) : (

  currentTransactions.map((t) => (

    <tr
      key={t.id}
     
className={`transition-all duration-300 shadow-sm ${
  darkMode
    ? "bg-gray-800 hover:bg-gray-700 text-white"
    : "bg-gray-50 hover:bg-blue-50 text-black"
}`}
    >

      <td className="py-4 px-4 rounded-l-xl">
        {t.title}
      </td>

      <td>
        ₹ {t.amount}
      </td>

      <td>
       
<span
  className={`px-3 py-1 rounded-full text-sm font-bold ${
    t.type === "income"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700"
  }`}
>
  {t.type}
</span>
      </td>

      <td>

  <div className="flex flex-col gap-2">

    <div className="flex items-center gap-2">

      <span>{t.category}</span>

      {t.recurring && (

        <span className="bg-yellow-400 text-black text-xs px-2 py-1 rounded-full font-bold">
          🔁 Recurring
        </span>

      )}

    </div>

    {t.reminder && (

      <span className="text-xs text-blue-600 font-semibold">
        ⏰ Reminder:
        {" "}
        {t.reminder}
      </span>

    )}

  </div>

</td>
      <td>{t.date}</td>
      <td>

  {t.receipt ? (

    <img
      src={t.receipt}
      alt="receipt"
      className="w-16 h-16 object-cover rounded-lg"
    />

  ) : (

    "No Receipt"

  )}

</td>

      <td className="flex gap-2 py-4 px-4 rounded-r-xl">

       
<button
  onClick={() => handleEdit(t)}
  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
>
  ✏️ Edit
</button>

       
<button
 
onClick={() => {

  setDeleteId(transactions.id);

  setShowDeleteModal(true);

}}

  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
>
  🗑 Delete
</button>


      </td>

    </tr>

  ))

)}

</tbody>
          </table>
          <div className="flex justify-center items-center gap-4 mt-6">

 <button
  onClick={() => {

    setCurrentPage((prev) =>
      Math.max(prev - 1, 1)
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  }}
  disabled={currentPage === 1}
  className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-xl"
>
  Previous
</button>

<span className="font-semibold">
  Page {currentPage} of {totalPages}
</span>

<button
  onClick={() => {

    setCurrentPage((prev) =>
      Math.min(prev + 1, totalPages)
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  }}
  disabled={currentPage === totalPages}
  className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-xl"
>
  Next
</button>

</div>

        </div>

{/* FLOATING BUTTON */}
<button
  onClick={() =>
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }
  className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white w-16 h-16 rounded-full shadow-2xl text-4xl flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
>
  .
</button>
{/* DELETE MODAL */}

{showDeleteModal && (

  <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl w-[350px]">

      <h2 className="text-xl font-bold mb-4 text-black dark:text-white">

        Delete Transaction

      </h2>

      <p className="text-gray-600 dark:text-gray-300 mb-6">

        Are you sure you want to delete this transaction?

      </p>

      <div className="flex justify-end gap-4">

        <button
          onClick={() =>
            setShowDeleteModal(false)
          }

          className="px-4 py-2 rounded-lg bg-gray-300"
        >
          Cancel
        </button>

        <button
          onClick={() => {

            handleDelete(deleteId);
            setShowDeleteModal(false);

          }}

          className="px-4 py-2 rounded-lg bg-red-500 text-white"
        >
          Delete
        </button>

      </div>

    </div>

  </div>

)}
      </div>
      </div>

  );
}

export default Dashboard;