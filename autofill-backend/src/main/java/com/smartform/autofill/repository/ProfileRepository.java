package com.smartform.autofill.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.smartform.autofill.model.Profile;

@Repository
public interface ProfileRepository extends MongoRepository<Profile, String> {
    
    // Find all profiles for a specific user
    List<Profile> findByUserId(String userId);
    
    // Find profile by user ID and profile name
    Profile findByUserIdAndProfileName(String userId, String profileName);
    
    // Check if profile name exists for a user
    Boolean existsByUserIdAndProfileName(String userId, String profileName);
}