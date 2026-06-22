import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

function DashboardCharts() {
  const studentData = [
    { name: "CSE", value: 20 },
    { name: "IT", value: 15 },
    { name: "AIDS", value: 10 },
    { name: "ECE", value: 8 },
  ];

  const attendanceData = [
    { month: "Jan", attendance: 70 },
    { month: "Feb", attendance: 75 },
    { month: "Mar", attendance: 82 },
    { month: "Apr", attendance: 90 },
    { month: "May", attendance: 88 },
    { month: "Jun", attendance: 92 },
  ];

  const feeData = [
    {
      status: "Paid",
      count: 8,
    },
    {
      status: "Pending",
      count: 3,
    },
  ];

  const COLORS = [
    "#2563eb",
    "#10b981",
    "#f59e0b",
    "#ef4444",
  ];

  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        marginTop: "30px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      {/* PIE CHART */}
      <h2>Student Distribution</h2>

      <div
        style={{
          width: "100%",
          height: 350,
        }}
      >
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={studentData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {studentData.map(
                (entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index %
                          COLORS.length
                      ]
                    }
                  />
                )
              )}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* ATTENDANCE LINE CHART */}
      <h2
        style={{
          marginTop: "40px",
        }}
      >
        Attendance Analytics
      </h2>

      <div
        style={{
          width: "100%",
          height: 350,
        }}
      >
        <ResponsiveContainer>
          <LineChart
            data={attendanceData}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="attendance"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* FEES BAR CHART */}
      <h2
        style={{
          marginTop: "40px",
        }}
      >
        Fee Status
      </h2>

      <div
        style={{
          width: "100%",
          height: 350,
        }}
      >
        <ResponsiveContainer>
          <BarChart data={feeData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="status" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="count"
              fill="#10b981"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DashboardCharts;