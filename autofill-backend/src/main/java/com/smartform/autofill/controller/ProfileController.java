package com.smartform.autofill.controller;

import com.smartform.autofill.dto.ProfileRequest;
import com.smartform.autofill.dto.ProfileResponse;
import com.smartform.autofill.service.ProfileService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/profiles")
public class ProfileController {
    
    @Autowired
    private ProfileService profileService;
    
    // Create new profile
    @PostMapping
    public ResponseEntity<?> createProfile(
            @Valid @RequestBody ProfileRequest request,
            Authentication authentication) {
        try {
            String username = authentication.getName();
            ProfileResponse response = profileService.createProfile(username, request);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Get all profiles for logged-in user
    @GetMapping
    public ResponseEntity<?> getAllProfiles(Authentication authentication) {
        try {
            String username = authentication.getName();
            List<ProfileResponse> profiles = profileService.getAllProfiles(username);
            return ResponseEntity.ok(profiles);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Get profile by ID
    @GetMapping("/{profileId}")
    public ResponseEntity<?> getProfileById(
            @PathVariable String profileId,
            Authentication authentication) {
        try {
            String username = authentication.getName();
            ProfileResponse response = profileService.getProfileById(username, profileId);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Update profile
    @PutMapping("/{profileId}")
    public ResponseEntity<?> updateProfile(
            @PathVariable String profileId,
            @Valid @RequestBody ProfileRequest request,
            Authentication authentication) {
        try {
            String username = authentication.getName();
            ProfileResponse response = profileService.updateProfile(username, profileId, request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Delete profile
    @DeleteMapping("/{profileId}")
    public ResponseEntity<?> deleteProfile(
            @PathVariable String profileId,
            Authentication authentication) {
        try {
            String username = authentication.getName();
            profileService.deleteProfile(username, profileId);
            return ResponseEntity.ok("Profile deleted successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
