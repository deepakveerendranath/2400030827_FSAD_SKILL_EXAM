package com.klu.springmvc.controller;

import com.klu.springmvc.entity.Student;
import com.klu.springmvc.exception.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/student")
public class StudentController {

    @GetMapping("/{id}")
    public Student getStudent(@PathVariable int id) {

        if (id <= 0) {
            throw new InvalidInputException("Student ID must be positive");
        }

        if (id != 1) {
            throw new StudentNotFoundException("Student with ID " + id + " not found");
        }

        return new Student(1, "Deepak", "Computer Science");
    }
}