package com.clinic.service;

import com.clinic.model.Prescription;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

@Service
public class PdfService {
    
    public byte[] generatePrescriptionPdf(Prescription prescription) {
        try {
            Document document = new Document();
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            PdfWriter.getInstance(document, baos);
            
            document.open();
            
            // Header
            Font headerFont = new Font(Font.FontFamily.HELVETICA, 18, Font.BOLD, BaseColor.BLUE);
            Paragraph header = new Paragraph("HEALTHCARE CLINIC", headerFont);
            header.setAlignment(Element.ALIGN_CENTER);
            document.add(header);
            
            document.add(new Paragraph(" "));
            
            Font titleFont = new Font(Font.FontFamily.HELVETICA, 16, Font.BOLD);
            Paragraph title = new Paragraph("PRESCRIPTION", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            document.add(title);
            
            document.add(new Paragraph(" "));
            document.add(new Paragraph("_____________________________________________"));
            document.add(new Paragraph(" "));
            
            // Patient Info
            Font boldFont = new Font(Font.FontFamily.HELVETICA, 12, Font.BOLD);
            Font normalFont = new Font(Font.FontFamily.HELVETICA, 12, Font.NORMAL);
            
            Paragraph patientInfo = new Paragraph();
            patientInfo.add(new Chunk("Patient Name: ", boldFont));
            patientInfo.add(new Chunk(prescription.getPatient().getName(), normalFont));
            document.add(patientInfo);
            
            Paragraph patientPhone = new Paragraph();
            patientPhone.add(new Chunk("Phone: ", boldFont));
            patientPhone.add(new Chunk(prescription.getPatient().getPhone(), normalFont));
            document.add(patientPhone);
            
            document.add(new Paragraph(" "));
            
            // Doctor Info
            Paragraph doctorInfo = new Paragraph();
            doctorInfo.add(new Chunk("Doctor: ", boldFont));
            doctorInfo.add(new Chunk(prescription.getDoctor().getName(), normalFont));
            document.add(doctorInfo);
            
            Paragraph specialty = new Paragraph();
            specialty.add(new Chunk("Specialty: ", boldFont));
            specialty.add(new Chunk(prescription.getDoctor().getSpecialty(), normalFont));
            document.add(specialty);
            
            document.add(new Paragraph(" "));
            
            // Date
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy");
            Paragraph date = new Paragraph();
            date.add(new Chunk("Date: ", boldFont));
            date.add(new Chunk(prescription.getPrescribedDate().format(formatter), normalFont));
            document.add(date);
            
            document.add(new Paragraph(" "));
            document.add(new Paragraph("_____________________________________________"));
            document.add(new Paragraph(" "));
            
            // Prescription Details
            Paragraph rxTitle = new Paragraph("Rx", new Font(Font.FontFamily.HELVETICA, 14, Font.BOLD));
            document.add(rxTitle);
            document.add(new Paragraph(" "));
            
            Paragraph medication = new Paragraph();
            medication.add(new Chunk("Medication: ", boldFont));
            medication.add(new Chunk(prescription.getMedicationName(), normalFont));
            document.add(medication);
            
            Paragraph dosage = new Paragraph();
            dosage.add(new Chunk("Dosage: ", boldFont));
            dosage.add(new Chunk(prescription.getDosage(), normalFont));
            document.add(dosage);
            
            Paragraph frequency = new Paragraph();
            frequency.add(new Chunk("Frequency: ", boldFont));
            frequency.add(new Chunk(prescription.getFrequency(), normalFont));
            document.add(frequency);
            
            Paragraph duration = new Paragraph();
            duration.add(new Chunk("Duration: ", boldFont));
            duration.add(new Chunk(prescription.getDuration() + " days", normalFont));
            document.add(duration);
            
            if (prescription.getInstructions() != null && !prescription.getInstructions().isEmpty()) {
                document.add(new Paragraph(" "));
                Paragraph instructions = new Paragraph();
                instructions.add(new Chunk("Instructions: ", boldFont));
                instructions.add(new Chunk(prescription.getInstructions(), normalFont));
                document.add(instructions);
            }
            
            document.add(new Paragraph(" "));
            document.add(new Paragraph(" "));
            document.add(new Paragraph("_____________________________________________"));
            
            // Footer
            Paragraph footer = new Paragraph("Doctor's Signature: _____________________", normalFont);
            footer.setAlignment(Element.ALIGN_RIGHT);
            document.add(footer);
            
            document.close();
            
            return baos.toByteArray();
            
        } catch (Exception e) {
            throw new RuntimeException("Error generating PDF", e);
        }
    }
}
