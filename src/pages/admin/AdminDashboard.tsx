import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LayoutDashboard, Users, Calendar, Settings, TrendingUp } from "lucide-react";

const navigation = [
  { name: "Overview", path: "/admin", icon: <LayoutDashboard className="h-5 w-5" /> },
  { name: "Users", path: "/admin/users", icon: <Users className="h-5 w-5" /> },
  { name: "Appointments", path: "/admin/appointments", icon: <Calendar className="h-5 w-5" /> },
  { name: "Analytics", path: "/admin/analytics", icon: <TrendingUp className="h-5 w-5" /> },
  { name: "Settings", path: "/admin/settings", icon: <Settings className="h-5 w-5" /> },
];

const stats = [
  { title: "Total Appointments", value: "248", change: "+12%", trend: "up" },
  { title: "Active Patients", value: "1,429", change: "+8%", trend: "up" },
  { title: "Staff Members", value: "24", change: "+2", trend: "up" },
  { title: "Revenue (Month)", value: "$45,231", change: "+15%", trend: "up" },
];

const recentAppointments = [
  { patient: "John Smith", doctor: "Dr. Chen", service: "General", time: "10:00 AM", status: "Confirmed" },
  { patient: "Emma Wilson", doctor: "Dr. Williams", service: "Cardiology", time: "11:30 AM", status: "Pending" },
  { patient: "Michael Brown", doctor: "Dr. Rodriguez", service: "Pediatrics", time: "02:00 PM", status: "Confirmed" },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout title="Admin Dashboard" navigation={navigation}>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <CardDescription>{stat.title}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline justify-between">
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <span className="text-sm font-medium text-green-600">{stat.change}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Appointments */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
            <CardDescription>Latest appointment bookings and their status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAppointments.map((apt, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{apt.patient}</p>
                    <p className="text-sm text-gray-500">{apt.doctor} • {apt.service}</p>
                  </div>
                  <div className="text-right mr-4">
                    <p className="text-sm font-medium text-gray-900">{apt.time}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    apt.status === "Confirmed" 
                      ? "bg-green-100 text-green-700" 
                      : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition cursor-pointer">
            <CardHeader>
              <Users className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Manage Users</CardTitle>
              <CardDescription>Add, edit, or remove staff members</CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition cursor-pointer">
            <CardHeader>
              <Calendar className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>View Appointments</CardTitle>
              <CardDescription>Monitor all clinic appointments</CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition cursor-pointer">
            <CardHeader>
              <Settings className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>System Settings</CardTitle>
              <CardDescription>Configure clinic preferences</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
