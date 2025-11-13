package com.clinic.service;

import com.clinic.model.Appointment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    
    @Autowired
    private JavaMailSender mailSender;
    
    public void sendAppointmentConfirmation(Appointment appointment) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(appointment.getPatientEmail());
        message.setSubject("Appointment Confirmation - Healthcare Clinic");
        message.setText(
            "Dear " + appointment.getPatientName() + ",\n\n" +
            "Your appointment has been confirmed.\n\n" +
            "Details:\n" +
            "Doctor: " + appointment.getDoctor().getName() + "\n" +
            "Date: " + appointment.getAppointmentDate() + "\n" +
            "Time: " + appointment.getAppointmentTime() + "\n" +
            "Service: " + appointment.getService() + "\n\n" +
            "Please arrive 15 minutes before your scheduled time.\n\n" +
            "Thank you,\n" +
            "Healthcare Clinic"
        );
        
        mailSender.send(message);
    }
    
    public void sendAppointmentRejection(Appointment appointment, String reason) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(appointment.getPatientEmail());
        message.setSubject("Appointment Update - Healthcare Clinic");
        message.setText(
            "Dear " + appointment.getPatientName() + ",\n\n" +
            "We regret to inform you that your appointment request has been declined.\n\n" +
            "Reason: " + reason + "\n\n" +
            "Please contact us to reschedule or for more information.\n\n" +
            "Thank you,\n" +
            "Healthcare Clinic"
        );
        
        mailSender.send(message);
    }
    
    public void sendAppointmentReschedule(Appointment appointment) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(appointment.getPatientEmail());
        message.setSubject("Appointment Rescheduled - Healthcare Clinic");
        message.setText(
            "Dear " + appointment.getPatientName() + ",\n\n" +
            "Your appointment has been rescheduled.\n\n" +
            "New Details:\n" +
            "Doctor: " + appointment.getDoctor().getName() + "\n" +
            "Date: " + appointment.getAppointmentDate() + "\n" +
            "Time: " + appointment.getAppointmentTime() + "\n" +
            "Service: " + appointment.getService() + "\n\n" +
            "Please arrive 15 minutes before your scheduled time.\n\n" +
            "Thank you,\n" +
            "Healthcare Clinic"
        );
        
        mailSender.send(message);
    }
    
    public void sendAppointmentReminder(Appointment appointment) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(appointment.getPatientEmail());
        message.setSubject("Appointment Reminder - Healthcare Clinic");
        message.setText(
            "Dear " + appointment.getPatientName() + ",\n\n" +
            "This is a reminder for your upcoming appointment.\n\n" +
            "Details:\n" +
            "Doctor: " + appointment.getDoctor().getName() + "\n" +
            "Date: " + appointment.getAppointmentDate() + "\n" +
            "Time: " + appointment.getAppointmentTime() + "\n\n" +
            "Please arrive 15 minutes before your scheduled time.\n\n" +
            "Thank you,\n" +
            "Healthcare Clinic"
        );
        
        mailSender.send(message);
    }
}
