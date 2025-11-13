import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Inbox, CheckCircle, XCircle, Clock } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const navigation = [
  { name: "Appointment Requests", path: "/receptionist", icon: <Inbox className="h-5 w-5" /> },
  { name: "All Appointments", path: "/receptionist/appointments", icon: <Calendar className="h-5 w-5" /> },
];

interface AppointmentRequest {
  id: string;
  patient: string;
  email: string;
  phone: string;
  service: string;
  doctor: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "rejected";
  notes?: string;
}

const initialRequests: AppointmentRequest[] = [
  {
    id: "1",
    patient: "Alice Johnson",
    email: "alice@example.com",
    phone: "(555) 123-4567",
    service: "General Consultation",
    doctor: "Dr. Michael Chen",
    date: "2024-01-15",
    time: "10:00 AM",
    status: "pending",
    notes: "First time patient"
  },
  {
    id: "2",
    patient: "Robert Davis",
    email: "robert@example.com",
    phone: "(555) 234-5678",
    service: "Cardiology",
    doctor: "Dr. Sarah Williams",
    date: "2024-01-16",
    time: "02:30 PM",
    status: "pending",
    notes: "Follow-up appointment"
  },
  {
    id: "3",
    patient: "Emily Martinez",
    email: "emily@example.com",
    phone: "(555) 345-6789",
    service: "Pediatrics",
    doctor: "Dr. James Rodriguez",
    date: "2024-01-17",
    time: "11:00 AM",
    status: "pending"
  },
];

export default function ReceptionistDashboard() {
  const [requests, setRequests] = useState<AppointmentRequest[]>(initialRequests);
  const { toast } = useToast();

  const handleConfirm = (id: string) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: "confirmed" as const } : req
    ));
    toast({
      title: "Appointment Confirmed",
      description: "Confirmation email sent to patient",
    });
  };

  const handleReject = (id: string) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: "rejected" as const } : req
    ));
    toast({
      title: "Appointment Rejected",
      description: "Rejection notice sent to patient",
      variant: "destructive",
    });
  };

  const pendingCount = requests.filter(r => r.status === "pending").length;

  return (
    <DashboardLayout title="Receptionist Panel" navigation={navigation}>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Appointment Requests</h1>
            <p className="text-gray-500 mt-1">Review and process patient booking requests</p>
          </div>
          <Badge variant="secondary" className="text-lg px-4 py-2">
            {pendingCount} Pending
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending Requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-yellow-600 mr-2" />
                <p className="text-3xl font-bold text-gray-900">{pendingCount}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Confirmed Today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                <p className="text-3xl font-bold text-gray-900">
                  {requests.filter(r => r.status === "confirmed").length}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Rejected</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <XCircle className="h-5 w-5 text-red-600 mr-2" />
                <p className="text-3xl font-bold text-gray-900">
                  {requests.filter(r => r.status === "rejected").length}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Appointment Requests */}
        <div className="space-y-4">
          {requests.map((request) => (
            <Card key={request.id} className={
              request.status === "confirmed" ? "border-green-200 bg-green-50" :
              request.status === "rejected" ? "border-red-200 bg-red-50" : ""
            }>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl">{request.patient}</CardTitle>
                    <CardDescription className="mt-1">
                      {request.email} • {request.phone}
                    </CardDescription>
                  </div>
                  <Badge variant={
                    request.status === "confirmed" ? "default" :
                    request.status === "rejected" ? "destructive" : "secondary"
                  }>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Service</p>
                    <p className="font-medium">{request.service}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Doctor</p>
                    <p className="font-medium">{request.doctor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Date</p>
                    <p className="font-medium">{new Date(request.date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Time</p>
                    <p className="font-medium">{request.time}</p>
                  </div>
                </div>
                {request.notes && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-500">Notes</p>
                    <p className="text-sm">{request.notes}</p>
                  </div>
                )}
                {request.status === "pending" && (
                  <div className="flex space-x-3">
                    <Button 
                      onClick={() => handleConfirm(request.id)}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Confirm
                    </Button>
                    <Button 
                      onClick={() => handleReject(request.id)}
                      variant="destructive"
                      className="flex-1"
                    >
                      <XCircle className="mr-2 h-4 w-4" />
                      Reject
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
