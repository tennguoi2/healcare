package com.clinic.controller;

import com.clinic.dto.AppointmentRequest;
import com.clinic.model.Appointment;
import com.clinic.model.Doctor;
import com.clinic.model.Patient;
import com.clinic.repository.AppointmentRepository;
import com.clinic.repository.DoctorRepository;
import com.clinic.repository.PatientRepository;
import com.clinic.service.EmailService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "*")
public class AppointmentController {
    
    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Autowired
    private EmailService emailService;
    
    @GetMapping
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return ResponseEntity.ok(appointmentRepository.findAll());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Appointment> getAppointmentById(@PathVariable Long id) {
        return appointmentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Appointment>> getAppointmentsByStatus(@PathVariable String status) {
        Appointment.Status appointmentStatus = Appointment.Status.valueOf(status.toUpperCase());
        return ResponseEntity.ok(appointmentRepository.findByStatus(appointmentStatus));
    }
    
    @PostMapping("/book")
    public ResponseEntity<Appointment> bookAppointment(@Valid @RequestBody AppointmentRequest request) {
        // Find or create patient
        Patient patient = patientRepository.findByEmail(request.getPatientEmail())
                .orElseGet(() -> {
                    Patient newPatient = new Patient();
                    newPatient.setName(request.getPatientName());
                    newPatient.setEmail(request.getPatientEmail());
                    newPatient.setPhone(request.getPatientPhone());
                    return patientRepository.save(newPatient);
                });
        
        // Get doctor
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        // Create appointment
        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setService(request.getService());
        appointment.setAppointmentDateTime(request.getAppointmentDateTime());
        appointment.setNotes(request.getNotes());
        appointment.setStatus(Appointment.Status.PENDING);
        
        Appointment savedAppointment = appointmentRepository.save(appointment);
        return ResponseEntity.ok(savedAppointment);
    }
    
    @PutMapping("/{id}/status")
    public ResponseEntity<Appointment> updateAppointmentStatus(
            @PathVariable Long id, 
            @RequestParam String status) {
        return appointmentRepository.findById(id)
                .map(appointment -> {
                    appointment.setStatus(Appointment.Status.valueOf(status.toUpperCase()));
                    return ResponseEntity.ok(appointmentRepository.save(appointment));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}/confirm")
    public ResponseEntity<Appointment> confirmAppointment(@PathVariable Long id) {
        return appointmentRepository.findById(id)
                .map(appointment -> {
                    appointment.setStatus("CONFIRMED");
                    Appointment updatedAppointment = appointmentRepository.save(appointment);
                    
                    // Send confirmation email
                    try {
                        emailService.sendAppointmentConfirmation(updatedAppointment);
                    } catch (Exception e) {
                        // Log error but don't fail the request
                        System.err.println("Failed to send email: " + e.getMessage());
                    }
                    
                    return ResponseEntity.ok(updatedAppointment);
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}/reject")
    public ResponseEntity<Appointment> rejectAppointment(@PathVariable Long id, @RequestBody String reason) {
        return appointmentRepository.findById(id)
                .map(appointment -> {
                    appointment.setStatus("REJECTED");
                    Appointment updatedAppointment = appointmentRepository.save(appointment);
                    
                    // Send rejection email
                    try {
                        emailService.sendAppointmentRejection(updatedAppointment, reason);
                    } catch (Exception e) {
                        System.err.println("Failed to send email: " + e.getMessage());
                    }
                    
                    return ResponseEntity.ok(updatedAppointment);
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}/reschedule")
    public ResponseEntity<Appointment> rescheduleAppointment(@PathVariable Long id, @RequestBody AppointmentRequest request) {
        return appointmentRepository.findById(id)
                .map(appointment -> {
                    appointment.setAppointmentDate(request.getAppointmentDate());
                    appointment.setAppointmentTime(request.getAppointmentTime());
                    appointment.setStatus("RESCHEDULED");
                    Appointment updatedAppointment = appointmentRepository.save(appointment);
                    
                    // Send reschedule email
                    try {
                        emailService.sendAppointmentReschedule(updatedAppointment);
                    } catch (Exception e) {
                        System.err.println("Failed to send email: " + e.getMessage());
                    }
                    
                    return ResponseEntity.ok(updatedAppointment);
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAppointment(@PathVariable Long id) {
        if (appointmentRepository.existsById(id)) {
            appointmentRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}