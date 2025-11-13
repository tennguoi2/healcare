import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Users, FileText, Pill, Calendar } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const navigation = [
  { name: "Patients", path: "/doctor", icon: <Users className="h-5 w-5" /> },
  { name: "Appointments", path: "/doctor/appointments", icon: <Calendar className="h-5 w-5" /> },
];

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  lastVisit: string;
  condition: string;
}

interface MedicalRecord {
  id: string;
  date: string;
  diagnosis: string;
  treatment: string;
  notes: string;
}

interface Prescription {
  id: string;
  date: string;
  medication: string;
  dosage: string;
  duration: string;
}

const patients: Patient[] = [
  { id: "1", name: "Alice Johnson", age: 34, gender: "Female", lastVisit: "2024-01-10", condition: "Hypertension" },
  { id: "2", name: "Robert Davis", age: 56, gender: "Male", lastVisit: "2024-01-08", condition: "Diabetes Type 2" },
  { id: "3", name: "Emily Martinez", age: 8, gender: "Female", lastVisit: "2024-01-05", condition: "Routine Checkup" },
  { id: "4", name: "James Wilson", age: 42, gender: "Male", lastVisit: "2024-01-03", condition: "Back Pain" },
];

export default function DoctorDashboard() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [medicalRecords] = useState<MedicalRecord[]>([
    {
      id: "1",
      date: "2024-01-10",
      diagnosis: "Essential Hypertension",
      treatment: "Lifestyle modifications, medication",
      notes: "Blood pressure: 145/95. Started on Lisinopril 10mg daily."
    }
  ]);
  const [prescriptions] = useState<Prescription[]>([
    {
      id: "1",
      date: "2024-01-10",
      medication: "Lisinopril",
      dosage: "10mg once daily",
      duration: "30 days"
    }
  ]);
  const { toast } = useToast();

  const [newRecord, setNewRecord] = useState({
    diagnosis: "",
    treatment: "",
    notes: ""
  });

  const [newPrescription, setNewPrescription] = useState({
    medication: "",
    dosage: "",
    duration: ""
  });

  const handleSaveRecord = () => {
    toast({
      title: "Medical Record Saved",
      description: "Patient record has been updated successfully",
    });
    setNewRecord({ diagnosis: "", treatment: "", notes: "" });
  };

  const handleSavePrescription = () => {
    toast({
      title: "Prescription Created",
      description: "Prescription has been saved and sent to pharmacy",
    });
    setNewPrescription({ medication: "", dosage: "", duration: "" });
  };

  return (
    <DashboardLayout title="Doctor Portal" navigation={navigation}>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Patient Management</h1>
          <p className="text-gray-500 mt-1">View and manage patient records and prescriptions</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Patient List */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Patient List</CardTitle>
              <CardDescription>Select a patient to view details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {patients.map((patient) => (
                  <div
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient)}
                    className={`p-3 rounded-lg cursor-pointer transition ${
                      selectedPatient?.id === patient.id
                        ? "bg-blue-100 border-2 border-blue-600"
                        : "bg-gray-50 hover:bg-gray-100"
                    }`}
                  >
                    <p className="font-medium text-gray-900">{patient.name}</p>
                    <p className="text-sm text-gray-500">{patient.age}y • {patient.gender}</p>
                    <p className="text-xs text-gray-400 mt-1">{patient.condition}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Patient Details */}
          <div className="lg:col-span-2 space-y-6">
            {selectedPatient ? (
              <>
                {/* Patient Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>{selectedPatient.name}</CardTitle>
                    <CardDescription>
                      {selectedPatient.age} years old • {selectedPatient.gender} • Last visit: {new Date(selectedPatient.lastVisit).toLocaleDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Current Condition</p>
                        <p className="font-medium">{selectedPatient.condition}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Patient ID</p>
                        <p className="font-medium">#{selectedPatient.id.padStart(6, '0')}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Medical Records */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Medical Records</CardTitle>
                        <CardDescription>Patient medical history and diagnoses</CardDescription>
                      </div>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm">
                            <FileText className="mr-2 h-4 w-4" />
                            Add Record
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Create Medical Record</DialogTitle>
                            <DialogDescription>Add a new medical record for {selectedPatient.name}</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="diagnosis">Diagnosis</Label>
                              <Input
                                id="diagnosis"
                                value={newRecord.diagnosis}
                                onChange={(e) => setNewRecord({ ...newRecord, diagnosis: e.target.value })}
                                placeholder="Enter diagnosis"
                              />
                            </div>
                            <div>
                              <Label htmlFor="treatment">Treatment Plan</Label>
                              <Input
                                id="treatment"
                                value={newRecord.treatment}
                                onChange={(e) => setNewRecord({ ...newRecord, treatment: e.target.value })}
                                placeholder="Enter treatment plan"
                              />
                            </div>
                            <div>
                              <Label htmlFor="notes">Clinical Notes</Label>
                              <Textarea
                                id="notes"
                                value={newRecord.notes}
                                onChange={(e) => setNewRecord({ ...newRecord, notes: e.target.value })}
                                placeholder="Enter clinical notes"
                                rows={4}
                              />
                            </div>
                            <Button onClick={handleSaveRecord} className="w-full">Save Record</Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {medicalRecords.map((record) => (
                        <div key={record.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <p className="font-medium text-gray-900">{record.diagnosis}</p>
                            <p className="text-sm text-gray-500">{new Date(record.date).toLocaleDateString()}</p>
                          </div>
                          <p className="text-sm text-gray-600 mb-2"><strong>Treatment:</strong> {record.treatment}</p>
                          <p className="text-sm text-gray-600"><strong>Notes:</strong> {record.notes}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Prescriptions */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Prescriptions</CardTitle>
                        <CardDescription>Active and past prescriptions</CardDescription>
                      </div>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm">
                            <Pill className="mr-2 h-4 w-4" />
                            New Prescription
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Create Prescription</DialogTitle>
                            <DialogDescription>Add a new prescription for {selectedPatient.name}</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="medication">Medication</Label>
                              <Input
                                id="medication"
                                value={newPrescription.medication}
                                onChange={(e) => setNewPrescription({ ...newPrescription, medication: e.target.value })}
                                placeholder="Enter medication name"
                              />
                            </div>
                            <div>
                              <Label htmlFor="dosage">Dosage</Label>
                              <Input
                                id="dosage"
                                value={newPrescription.dosage}
                                onChange={(e) => setNewPrescription({ ...newPrescription, dosage: e.target.value })}
                                placeholder="e.g., 10mg once daily"
                              />
                            </div>
                            <div>
                              <Label htmlFor="duration">Duration</Label>
                              <Input
                                id="duration"
                                value={newPrescription.duration}
                                onChange={(e) => setNewPrescription({ ...newPrescription, duration: e.target.value })}
                                placeholder="e.g., 30 days"
                              />
                            </div>
                            <Button onClick={handleSavePrescription} className="w-full">Create Prescription</Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {prescriptions.map((prescription) => (
                        <div key={prescription.id} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex justify-between items-start mb-2">
                            <p className="font-medium text-gray-900">{prescription.medication}</p>
                            <p className="text-sm text-gray-500">{new Date(prescription.date).toLocaleDateString()}</p>
                          </div>
                          <p className="text-sm text-gray-600">{prescription.dosage}</p>
                          <p className="text-sm text-gray-500">Duration: {prescription.duration}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Select a patient to view their details</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
