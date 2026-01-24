const API_URL = 'https://smart-form-autofill.onrender.com';

// DOM Elements
const loginView = document.getElementById('loginView');
const mainView = document.getElementById('mainView');
const loginSection = document.getElementById('loginSection');
const registerSection = document.getElementById('registerSection');
const addProfileForm = document.getElementById('addProfileForm');

// Custom fields counter
let customFieldCounter = 0;

// Check if user is logged in
chrome.storage.local.get(['token', 'username'], (result) => {
    if (result.token) {
        showMainView(result.username);
        loadProfiles();
    } else {
        showLoginView();
    }
});

// Switch between login and register
document.getElementById('showRegister').addEventListener('click', (e) => {
    e.preventDefault();
    loginSection.style.display = 'none';
    registerSection.style.display = 'block';
});

document.getElementById('showLogin').addEventListener('click', (e) => {
    e.preventDefault();
    registerSection.style.display = 'none';
    loginSection.style.display = 'block';
});

// Register
document.getElementById('registerBtn').addEventListener('click', async () => {
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    if (!username || !email || !password) {
        showMessage('authMessage', 'Please fill all fields', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            chrome.storage.local.set({
                token: data.token,
                username: data.username
            }, () => {
                showMainView(data.username);
                loadProfiles();
            });
        } else {
            showMessage('authMessage', data || 'Registration failed', 'error');
        }
    } catch (error) {
        showMessage('authMessage', 'Server connection failed', 'error');
    }
});

// Login
document.getElementById('loginBtn').addEventListener('click', async () => {
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    if (!username || !password) {
        showMessage('authMessage', 'Please fill all fields', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            chrome.storage.local.set({
                token: data.token,
                username: data.username
            }, () => {
                showMainView(data.username);
                loadProfiles();
            });
        } else {
            showMessage('authMessage', data || 'Login failed', 'error');
        }
    } catch (error) {
        showMessage('authMessage', 'Server connection failed', 'error');
    }
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    chrome.storage.local.remove(['token', 'username'], () => {
        showLoginView();
    });
});

// Show add profile form
document.getElementById('showAddProfile').addEventListener('click', () => {
    addProfileForm.style.display = 'block';
    document.getElementById('customFieldsContainer').innerHTML = ''; // Clear custom fields
    customFieldCounter = 0;
});

// Add custom field
document.getElementById('addCustomFieldBtn').addEventListener('click', () => {
    const container = document.getElementById('customFieldsContainer');
    const fieldId = `customField_${customFieldCounter++}`;

    const fieldDiv = document.createElement('div');
    fieldDiv.className = 'custom-field';
    fieldDiv.id = fieldId;
    fieldDiv.style.cssText = 'display: flex; gap: 5px; margin-bottom: 10px;';

    fieldDiv.innerHTML = `
        <input type="text" class="custom-field-key" placeholder="Field Name (e.g., LinkedIn)" style="flex: 1;" />
        <input type="text" class="custom-field-value" placeholder="Value" style="flex: 1;" />
        <button class="remove-custom-field" data-field="${fieldId}" style="background: #dc3545; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer;">✕</button>
    `;

    container.appendChild(fieldDiv);

    // Add remove listener
    fieldDiv.querySelector('.remove-custom-field').addEventListener('click', (e) => {
        const fieldToRemove = e.target.getAttribute('data-field');
        document.getElementById(fieldToRemove).remove();
    });
});

// Cancel add profile
document.getElementById('cancelAddProfile').addEventListener('click', () => {
    addProfileForm.style.display = 'none';
    clearProfileForm();
});

// Save profile
document.getElementById('saveProfileBtn').addEventListener('click', async () => {
    const profileName = document.getElementById('profileName').value;

    if (!profileName) {
        showMessage('mainMessage', 'Profile name is required', 'error');
        return;
    }

    // Collect custom fields
    const customFields = {};
    const customFieldDivs = document.querySelectorAll('.custom-field');
    customFieldDivs.forEach(div => {
        const key = div.querySelector('.custom-field-key').value.trim();
        const value = div.querySelector('.custom-field-value').value.trim();
        if (key && value) {
            customFields[key] = value;
        }
    });

    const profileData = {
        profileName,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zipCode: document.getElementById('zipCode').value,
        country: document.getElementById('country').value,
        dateOfBirth: document.getElementById('dateOfBirth').value,
        company: document.getElementById('company').value,
        jobTitle: document.getElementById('jobTitle').value,
        customFields: customFields
    };

    chrome.storage.local.get(['token'], async (result) => {
        try {
            const response = await fetch(`${API_URL}/api/profiles`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${result.token}`
                },
                body: JSON.stringify(profileData)
            });

            const data = await response.json();

            if (response.ok) {
                showMessage('mainMessage', 'Profile saved successfully!', 'success');
                addProfileForm.style.display = 'none';
                clearProfileForm();
                loadProfiles();
            } else {
                showMessage('mainMessage', data || 'Failed to save profile', 'error');
            }
        } catch (error) {
            showMessage('mainMessage', 'Server connection failed', 'error');
        }
    });
});

// Autofill button
document.getElementById('autofillBtn').addEventListener('click', async () => {
    const profileId = document.getElementById('profileSelect').value;

    if (!profileId) {
        showMessage('mainMessage', 'Please select a profile', 'error');
        return;
    }

    chrome.storage.local.get(['token'], async (result) => {
        try {
            console.log('Fetching profile:', profileId);
            const response = await fetch(`${API_URL}/api/profiles/${profileId}`, {
                headers: {
                    'Authorization': `Bearer ${result.token}`
                }
            });

            const profile = await response.json();
            console.log('Profile received:', profile);

            if (response.ok) {
                // Send profile data to content script
                chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                    if (!tabs[0]) {
                        showMessage('mainMessage', 'No active tab found', 'error');
                        return;
                    }

                    console.log('Sending to tab:', tabs[0].id);
                    chrome.tabs.sendMessage(tabs[0].id, {
                        action: 'autofill',
                        profile: profile
                    }, (response) => {
                        if (chrome.runtime.lastError) {
                            console.error('Error:', chrome.runtime.lastError);
                            showMessage('mainMessage', 'Reload the page and try again', 'error');
                        } else {
                            console.log('Message sent successfully');
                            showMessage('mainMessage', 'Autofilling form...', 'success');
                        }
                    });
                });
            } else {
                showMessage('mainMessage', 'Failed to load profile', 'error');
            }
        } catch (error) {
            console.error('Fetch error:', error);
            showMessage('mainMessage', 'Connection error: ' + error.message, 'error');
        }
    });
});

// Enable autofill button when profile is selected
document.getElementById('profileSelect').addEventListener('change', (e) => {
    document.getElementById('autofillBtn').disabled = !e.target.value;
});

// Load profiles
async function loadProfiles() {
    chrome.storage.local.get(['token'], async (result) => {
        try {
            const response = await fetch(`${API_URL}/api/profiles`, {
                headers: {
                    'Authorization': `Bearer ${result.token}`
                }
            });

            const profiles = await response.json();

            if (response.ok) {
                displayProfiles(profiles);
            }
        } catch (error) {
            console.error('Failed to load profiles:', error);
        }
    });
}

// Display profiles
function displayProfiles(profiles) {
    const profileSelect = document.getElementById('profileSelect');
    const profilesList = document.getElementById('profilesList');

    // Clear existing options except first
    profileSelect.innerHTML = '<option value="">-- Select Profile --</option>';
    profilesList.innerHTML = '';

    if (Array.isArray(profiles)) {
        profiles.forEach(profile => {
            // Add to select dropdown
            const option = document.createElement('option');
            option.value = profile.id;
            option.textContent = profile.profileName;
            profileSelect.appendChild(option);

            // Add to profiles list
            const profileItem = document.createElement('div');
            profileItem.className = 'profile-item';
            profileItem.innerHTML = `
                <h4>${profile.profileName}</h4>
                <p>${profile.firstName} ${profile.lastName}</p>
                <p>${profile.email || ''}</p>
                <button class="delete-btn" data-id="${profile.id}">Delete</button>
            `;
            profilesList.appendChild(profileItem);
        });

        // Add delete listeners
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => deleteProfile(btn.dataset.id));
        });
    } else if (profiles.id) {
        // Single profile
        const option = document.createElement('option');
        option.value = profiles.id;
        option.textContent = profiles.profileName;
        profileSelect.appendChild(option);

        const profileItem = document.createElement('div');
        profileItem.className = 'profile-item';
        profileItem.innerHTML = `
            <h4>${profiles.profileName}</h4>
            <p>${profiles.firstName} ${profiles.lastName}</p>
            <p>${profiles.email || ''}</p>
            <button class="delete-btn" data-id="${profiles.id}">Delete</button>
        `;
        profilesList.appendChild(profileItem);

        document.querySelector('.delete-btn').addEventListener('click', () => deleteProfile(profiles.id));
    }
}

// Delete profile
async function deleteProfile(profileId) {
    if (!confirm('Are you sure you want to delete this profile?')) return;

    chrome.storage.local.get(['token'], async (result) => {
        try {
            const response = await fetch(`${API_URL}/api/profiles/${profileId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${result.token}`
                }
            });

            if (response.ok) {
                showMessage('mainMessage', 'Profile deleted successfully', 'success');
                loadProfiles();
            } else {
                showMessage('mainMessage', 'Failed to delete profile', 'error');
            }
        } catch (error) {
            showMessage('mainMessage', 'Server connection failed', 'error');
        }
    });
}

// Helper functions
function showLoginView() {
    loginView.style.display = 'block';
    mainView.style.display = 'none';
}

function showMainView(username) {
    loginView.style.display = 'none';
    mainView.style.display = 'block';
    document.getElementById('usernameDisplay').textContent = username;
}

function showMessage(elementId, message, type) {
    const messageEl = document.getElementById(elementId);
    messageEl.textContent = message;
    messageEl.className = `message ${type}`;
    setTimeout(() => {
        messageEl.style.display = 'none';
    }, 3000);
}

function clearProfileForm() {
    document.getElementById('profileName').value = '';
    document.getElementById('firstName').value = '';
    document.getElementById('lastName').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('address').value = '';
    document.getElementById('city').value = '';
    document.getElementById('state').value = '';
    document.getElementById('zipCode').value = '';
    document.getElementById('country').value = '';
    document.getElementById('dateOfBirth').value = '';
    document.getElementById('company').value = '';
    document.getElementById('jobTitle').value = '';
    document.getElementById('customFieldsContainer').innerHTML = '';
    customFieldCounter = 0;
}
