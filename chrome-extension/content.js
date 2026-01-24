// Listen for autofill message from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('=== MESSAGE RECEIVED ===');
    console.log('Request:', request);

    if (request.action === 'autofill') {
        console.log('Starting autofill...');
        console.log('Profile:', request.profile);

        // Add delay to ensure page is ready
        setTimeout(() => {
            autofillForm(request.profile);
        }, 100);

        sendResponse({ success: true });
    }
    return true;
});

// Autofill form with profile data
function autofillForm(profile) {
    console.log('=== AUTOFILL STARTING ===');
    console.log('Profile:', profile);

    // Get all visible input fields
    const inputs = document.querySelectorAll('input:not([type="hidden"]):not([type="password"]), textarea');
    console.log(`Found ${inputs.length} input fields`);

    let filledCount = 0;

    inputs.forEach((input, index) => {
        // Get all possible identifiers
        const ariaLabel = input.getAttribute('aria-label');
        const name = input.name || '';
        const id = input.id || '';
        const placeholder = input.placeholder || '';
        const dataLabel = input.getAttribute('data-label');
        const title = input.title || '';

        // CRITICAL: Get aria-labelledby text (Google Forms use this!)
        let ariaLabelledByText = '';
        const ariaLabelledBy = input.getAttribute('aria-labelledby');
        if (ariaLabelledBy) {
            const ids = ariaLabelledBy.split(' ');
            ids.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    ariaLabelledByText += ' ' + element.textContent;
                }
            });
        }

        // Get parent labels and surrounding text
        let parentText = '';
        let labelText = '';

        // Check for label element
        if (input.id) {
            const label = document.querySelector(`label[for="${input.id}"]`);
            if (label) labelText = label.textContent;
        }

        // Check parent elements for text
        let parent = input.parentElement;
        for (let i = 0; i < 3; i++) {
            if (parent) {
                const text = parent.textContent || '';
                if (text && text.length < 200) {
                    parentText += ' ' + text;
                }
                parent = parent.parentElement;
            }
        }

        const allText = `${ariaLabel} ${name} ${id} ${placeholder} ${dataLabel} ${title} ${labelText} ${ariaLabelledByText} ${parentText}`.toLowerCase();

        console.log(`\nField ${index + 1}:`)
        console.log(`  Element:`, input);
        console.log(`  aria-labelledby IDs: "${ariaLabelledBy}"`);
        console.log(`  aria-labelledby TEXT: "${ariaLabelledByText}"`);
        console.log(`  Combined search text: "${allText.substring(0, 200)}"`);

        let filled = false;

        // Try to fill based on field content
        if (!filled && (allText.includes('full name') || allText.includes('fullname'))) {
            if (profile.firstName && profile.lastName) {
                setFieldValue(input, `${profile.firstName} ${profile.lastName}`);
                console.log(`  ✓ FILLED: Full Name = "${profile.firstName} ${profile.lastName}"`);
                filledCount++;
                filled = true;
            }
        }

        if (!filled && (allText.includes('email') || allText.includes('e-mail'))) {
            if (profile.email) {
                setFieldValue(input, profile.email);
                console.log(`  ✓ FILLED: Email = "${profile.email}"`);
                filledCount++;
                filled = true;
            }
        }

        if (!filled && (allText.includes('phone') || allText.includes('contact') || allText.includes('mobile') || allText.includes('number'))) {
            if (profile.phone) {
                setFieldValue(input, profile.phone);
                console.log(`  ✓ FILLED: Phone = "${profile.phone}"`);
                filledCount++;
                filled = true;
            }
        }

        if (!filled && (allText.includes('first') || allText.includes('fname'))) {
            if (profile.firstName) {
                setFieldValue(input, profile.firstName);
                console.log(`  ✓ FILLED: First Name = "${profile.firstName}"`);
                filledCount++;
                filled = true;
            }
        }

        if (!filled && (allText.includes('last') || allText.includes('lname') || allText.includes('surname'))) {
            if (profile.lastName) {
                setFieldValue(input, profile.lastName);
                console.log(`  ✓ FILLED: Last Name = "${profile.lastName}"`);
                filledCount++;
                filled = true;
            }
        }

        if (!filled && allText.includes('address') && !allText.includes('email')) {
            if (profile.address) {
                setFieldValue(input, profile.address);
                console.log(`  ✓ FILLED: Address = "${profile.address}"`);
                filledCount++;
                filled = true;
            }
        }

        if (!filled && allText.includes('city')) {
            if (profile.city) {
                setFieldValue(input, profile.city);
                console.log(`  ✓ FILLED: City = "${profile.city}"`);
                filledCount++;
                filled = true;
            }
        }

        if (!filled && (allText.includes('state') || allText.includes('province'))) {
            if (profile.state) {
                setFieldValue(input, profile.state);
                console.log(`  ✓ FILLED: State = "${profile.state}"`);
                filledCount++;
                filled = true;
            }
        }

        if (!filled && (allText.includes('zip') || allText.includes('postal'))) {
            if (profile.zipCode) {
                setFieldValue(input, profile.zipCode);
                console.log(`  ✓ FILLED: Zip = "${profile.zipCode}"`);
                filledCount++;
                filled = true;
            }
        }

        if (!filled && allText.includes('country')) {
            if (profile.country) {
                setFieldValue(input, profile.country);
                console.log(`  ✓ FILLED: Country = "${profile.country}"`);
                filledCount++;
                filled = true;
            }
        }

        // Try custom fields if still not filled
        if (!filled && profile.customFields) {
            for (const [key, value] of Object.entries(profile.customFields)) {
                if (allText.includes(key.toLowerCase())) {
                    setFieldValue(input, value);
                    console.log(`  ✓ FILLED: Custom Field "${key}" = "${value}"`);
                    filledCount++;
                    filled = true;
                    break;
                }
            }
        }

        if (!filled) {
            console.log(`  ✗ NOT FILLED (no match)`);
        }
    });

    console.log(`\n=== AUTOFILL COMPLETE ===`);
    console.log(`Total fields filled: ${filledCount}`);

    showNotification(`✅ Filled ${filledCount} field(s)!`);
}

// Set field value with all necessary events
function setFieldValue(input, value) {
    // Method 1: Direct value setting
    input.value = value;

    // Method 2: Use native setter (for React/Vue forms)
    try {
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        nativeInputValueSetter.call(input, value);
    } catch (e) {
        console.log('Native setter failed:', e);
    }

    // Trigger all events
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.dispatchEvent(new Event('blur', { bubbles: true }));
    input.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true }));
    input.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));

    // Focus and blur
    input.focus();
    setTimeout(() => {
        input.blur();
    }, 50);

    // Visual feedback
    const originalBackground = input.style.backgroundColor;
    input.style.backgroundColor = '#90EE90';
    input.style.transition = 'background-color 0.3s';
    setTimeout(() => {
        input.style.backgroundColor = originalBackground;
    }, 2000);
}

// Check if field name matches any of the keywords
function matchField(fieldStr, keywords) {
    return keywords.some(keyword => fieldStr.includes(keyword));
}

// Fill input with value
function fillInput(input, value, fieldName) {
    console.log(`  ✓ Filling ${fieldName}: "${value}"`);

    if (input.tagName === 'SELECT') {
        // For select dropdowns
        const options = Array.from(input.options);
        const matchingOption = options.find(opt =>
            opt.value.toLowerCase() === value.toLowerCase() ||
            opt.text.toLowerCase() === value.toLowerCase()
        );
        if (matchingOption) {
            input.value = matchingOption.value;
            input.dispatchEvent(new Event('change', { bubbles: true }));
        }
    } else {
        // For text inputs - use native setter first
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        nativeInputValueSetter.call(input, value);

        // Trigger all events for compatibility
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        input.dispatchEvent(new Event('blur', { bubbles: true }));

        // Focus and blur to trigger validation
        input.focus();
        setTimeout(() => input.blur(), 10);
    }

    // Visual feedback
    const originalBg = input.style.backgroundColor;
    input.style.backgroundColor = '#d4edda';
    setTimeout(() => {
        input.style.backgroundColor = originalBg;
    }, 1500);
}

// Get label text for an input
function getInputLabel(input) {
    // Check for label element
    if (input.id) {
        const label = document.querySelector(`label[for="${input.id}"]`);
        if (label) return label.textContent;
    }

    // Check for parent label
    const parentLabel = input.closest('label');
    if (parentLabel) return parentLabel.textContent;

    // Check for aria-label
    if (input.getAttribute('aria-label')) {
        return input.getAttribute('aria-label');
    }

    return '';
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 999999;
        font-family: Arial, sans-serif;
        font-size: 16px;
        font-weight: bold;
        animation: slideIn 0.3s ease-out;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(400px)';
        notification.style.transition = 'all 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

console.log('SmartForm Autofill extension loaded');
