package com.smartform.autofill.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProfileResponse {
    
    private String id;
    private String profileName;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String address;
    private String city;
    private String state;
    private String zipCode;
    private String country;
    private LocalDate dateOfBirth;
    private String company;
    private String jobTitle;
    private Map<String, String> customFields = new HashMap<>();
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
