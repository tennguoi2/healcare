package com.clinic.controller;

import com.clinic.model.Prescription;
import com.clinic.repository.PrescriptionRepository;
import com.clinic.service.PdfService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prescriptions")
@CrossOrigin(origins = "*")
public class PrescriptionController {
    
    @Autowired
    private PrescriptionRepository prescriptionRepository;
    
    @Autowired
    private PdfService pdfService;
    
    @GetMapping
    public ResponseEntity<List<Prescription>> getAllPrescriptions() {
        return ResponseEntity.ok(prescriptionRepository.findAll());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Prescription> getPrescriptionById(@PathVariable Long id) {
        return prescriptionRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Prescription>> getPrescriptionsByPatient(@PathVariable Long patientId) {
        List<Prescription> prescriptions = prescriptionRepository.findByPatientId(patientId);
        return ResponseEntity.ok(prescriptions);
    }
    
    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Prescription>> getPrescriptionsByDoctor(@PathVariable Long doctorId) {
        List<Prescription> prescriptions = prescriptionRepository.findByDoctorId(doctorId);
        return ResponseEntity.ok(prescriptions);
    }
    
    @GetMapping("/medical-record/{recordId}")
    public ResponseEntity<List<Prescription>> getPrescriptionsByMedicalRecord(@PathVariable Long recordId) {
        List<Prescription> prescriptions = prescriptionRepository.findByMedicalRecordId(recordId);
        return ResponseEntity.ok(prescriptions);
    }
    
    @PostMapping
    public ResponseEntity<Prescription> createPrescription(@RequestBody Prescription prescription) {
        Prescription savedPrescription = prescriptionRepository.save(prescription);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedPrescription);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Prescription> updatePrescription(@PathVariable Long id, @RequestBody Prescription prescriptionDetails) {
        return prescriptionRepository.findById(id)
                .map(prescription -> {
                    prescription.setMedicationName(prescriptionDetails.getMedicationName());
                    prescription.setDosage(prescriptionDetails.getDosage());
                    prescription.setFrequency(prescriptionDetails.getFrequency());
                    prescription.setDuration(prescriptionDetails.getDuration());
                    prescription.setInstructions(prescriptionDetails.getInstructions());
                    Prescription updatedPrescription = prescriptionRepository.save(prescription);
                    return ResponseEntity.ok(updatedPrescription);
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePrescription(@PathVariable Long id) {
        if (prescriptionRepository.existsById(id)) {
            prescriptionRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
    
    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> exportPrescriptionToPdf(@PathVariable Long id) {
        return prescriptionRepository.findById(id)
                .map(prescription -> {
                    byte[] pdfBytes = pdfService.generatePrescriptionPdf(prescription);
                    HttpHeaders headers = new HttpHeaders();
                    headers.setContentType(MediaType.APPLICATION_PDF);
                    headers.setContentDispositionFormData("attachment", "prescription_" + id + ".pdf");
                    return new ResponseEntity<>(pdfBytes, headers, HttpStatus.OK);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
