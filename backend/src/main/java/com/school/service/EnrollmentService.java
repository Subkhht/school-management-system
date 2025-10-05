package com.school.service;

import com.school.dto.EnrollmentDTO;
import com.school.exception.ResourceNotFoundException;
import com.school.exception.DuplicateResourceException;
import com.school.model.Enrollment;
import com.school.repository.EnrollmentRepository;
import com.school.repository.StudentRepository;
import com.school.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class EnrollmentService {
    
    private final EnrollmentRepository enrollmentRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    
    public List<EnrollmentDTO> getAllEnrollments() {
        return enrollmentRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public EnrollmentDTO enrollStudent(EnrollmentDTO enrollmentDTO) {
        // Verify student exists
        if (!studentRepository.existsById(enrollmentDTO.getStudentId())) {
            throw new ResourceNotFoundException("Student not found with id: " + enrollmentDTO.getStudentId());
        }
        
        // Verify course exists
        if (!courseRepository.existsById(enrollmentDTO.getCourseId())) {
            throw new ResourceNotFoundException("Course not found with id: " + enrollmentDTO.getCourseId());
        }
        
        if (enrollmentRepository.existsByStudentIdAndCourseId(enrollmentDTO.getStudentId(), enrollmentDTO.getCourseId())) {
            throw new DuplicateResourceException("Student is already enrolled in this course");
        }
        
        // Create enrollment record (no need to modify Student-Course relationship)
        Enrollment enrollment = new Enrollment();
        enrollment.setStudentId(enrollmentDTO.getStudentId());
        enrollment.setCourseId(enrollmentDTO.getCourseId());
        enrollment.setEnrollmentDate(LocalDate.now());
        enrollment.setStatus("ACTIVE");
        
        Enrollment savedEnrollment = enrollmentRepository.save(enrollment);
        return convertToDTO(savedEnrollment);
    }
    
    public void unenrollStudent(Long studentId, Long courseId) {
        // Verify student exists
        if (!studentRepository.existsById(studentId)) {
            throw new ResourceNotFoundException("Student not found with id: " + studentId);
        }
        
        // Verify course exists
        if (!courseRepository.existsById(courseId)) {
            throw new ResourceNotFoundException("Course not found with id: " + courseId);
        }
        
        if (!enrollmentRepository.existsByStudentIdAndCourseId(studentId, courseId)) {
            throw new ResourceNotFoundException("Enrollment not found");
        }
        
        // Delete enrollment record (no need to modify Student-Course relationship)
        enrollmentRepository.deleteByStudentIdAndCourseId(studentId, courseId);
    }
    
    public List<EnrollmentDTO> getEnrollmentsByStudent(Long studentId) {
        studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + studentId));
        
        return enrollmentRepository.findByStudentId(studentId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<EnrollmentDTO> getEnrollmentsByCourse(Long courseId) {
        courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));
        
        return enrollmentRepository.findByCourseId(courseId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    private EnrollmentDTO convertToDTO(Enrollment enrollment) {
        EnrollmentDTO dto = new EnrollmentDTO();
        dto.setId(enrollment.getId());
        dto.setStudentId(enrollment.getStudentId());
        dto.setCourseId(enrollment.getCourseId());
        dto.setEnrollmentDate(enrollment.getEnrollmentDate());
        dto.setStatus(enrollment.getStatus());
        dto.setGrade(enrollment.getGrade());
        
        // Add student and course names
        studentRepository.findById(enrollment.getStudentId()).ifPresent(student -> 
            dto.setStudentName(student.getFirstName() + " " + student.getLastName())
        );
        
        courseRepository.findById(enrollment.getCourseId()).ifPresent(course -> 
            dto.setCourseName(course.getName())
        );
        
        return dto;
    }
}
