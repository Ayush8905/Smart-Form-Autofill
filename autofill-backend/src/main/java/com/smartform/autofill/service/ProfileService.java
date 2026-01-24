package com.smartform.autofill.service;

import com.smartform.autofill.dto.ProfileRequest;
import com.smartform.autofill.dto.ProfileResponse;
import com.smartform.autofill.model.Profile;
import com.smartform.autofill.model.User;
import com.smartform.autofill.repository.ProfileRepository;
import com.smartform.autofill.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProfileService {
    
    @Autowired
    private ProfileRepository profileRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    // Create new profile
    public ProfileResponse createProfile(String username, ProfileRequest request) {
        // Get user by username
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Check if profile name already exists for this user
        if (profileRepository.existsByUserIdAndProfileName(user.getId(), request.getProfileName())) {
            throw new RuntimeException("Profile name already exists");
        }
        
        // Create new profile
        Profile profile = new Profile();
        profile.setUserId(user.getId());
        profile.setProfileName(request.getProfileName());
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setEmail(request.getEmail());
        profile.setPhone(request.getPhone());
        profile.setAddress(request.getAddress());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setZipCode(request.getZipCode());
        profile.setCountry(request.getCountry());
        profile.setDateOfBirth(request.getDateOfBirth());
        profile.setCompany(request.getCompany());
        profile.setJobTitle(request.getJobTitle());
        profile.setCustomFields(request.getCustomFields());
        
        // Save to database
        Profile savedProfile = profileRepository.save(profile);
        
        // Convert to response DTO
        return convertToResponse(savedProfile);
    }
    
    // Get all profiles for a user
    public List<ProfileResponse> getAllProfiles(String username) {
        // Get user by username
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Get all profiles for this user
        List<Profile> profiles = profileRepository.findByUserId(user.getId());
        
        // Convert to response DTOs
        return profiles.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    // Get profile by ID
    public ProfileResponse getProfileById(String username, String profileId) {
        // Get user by username
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Get profile
        Profile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        
        // Verify profile belongs to this user
        if (!profile.getUserId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }
        
        return convertToResponse(profile);
    }
    
    // Update profile
    public ProfileResponse updateProfile(String username, String profileId, ProfileRequest request) {
        // Get user by username
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Get profile
        Profile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        
        // Verify profile belongs to this user
        if (!profile.getUserId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }
        
        // Check if new profile name already exists (if name is being changed)
        if (!profile.getProfileName().equals(request.getProfileName())) {
            if (profileRepository.existsByUserIdAndProfileName(user.getId(), request.getProfileName())) {
                throw new RuntimeException("Profile name already exists");
            }
        }
        
        // Update profile fields
        profile.setProfileName(request.getProfileName());
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setEmail(request.getEmail());
        profile.setPhone(request.getPhone());
        profile.setAddress(request.getAddress());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setZipCode(request.getZipCode());
        profile.setCountry(request.getCountry());
        profile.setDateOfBirth(request.getDateOfBirth());
        profile.setCompany(request.getCompany());
        profile.setJobTitle(request.getJobTitle());
        profile.setCustomFields(request.getCustomFields());
        
        // Save to database
        Profile updatedProfile = profileRepository.save(profile);
        
        return convertToResponse(updatedProfile);
    }
    
    // Delete profile
    public void deleteProfile(String username, String profileId) {
        // Get user by username
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Get profile
        Profile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        
        // Verify profile belongs to this user
        if (!profile.getUserId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }
        
        // Delete profile
        profileRepository.delete(profile);
    }
    
    // Helper method to convert Profile entity to ProfileResponse DTO
    private ProfileResponse convertToResponse(Profile profile) {
        ProfileResponse response = new ProfileResponse();
        response.setId(profile.getId());
        response.setProfileName(profile.getProfileName());
        response.setFirstName(profile.getFirstName());
        response.setLastName(profile.getLastName());
        response.setEmail(profile.getEmail());
        response.setPhone(profile.getPhone());
        response.setAddress(profile.getAddress());
        response.setCity(profile.getCity());
        response.setState(profile.getState());
        response.setZipCode(profile.getZipCode());
        response.setCountry(profile.getCountry());
        response.setDateOfBirth(profile.getDateOfBirth());
        response.setCompany(profile.getCompany());
        response.setJobTitle(profile.getJobTitle());
        response.setCustomFields(profile.getCustomFields());
        response.setCreatedAt(profile.getCreatedAt());
        response.setUpdatedAt(profile.getUpdatedAt());
        return response;
    }
}
