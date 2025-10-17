
# Debugging Report - Movie Night Survey Form

## Step 1 – Breakpoint 1 (line 5)
Paused at: form.addEventListener("submit", ...)
Reason: Entry point for validation.  
After stepping: Ran preventDefault()and clearErrors().

## Step 2 – Email Regex Validation (line 12)
Paused at: Inside validateForm() if (!emailPattern.test(...)) 
Reason: To verify regex behavior.  
After stepping: Moved to showError("email", "Please enter a valid email address").

## Step 3 – Error Message Display (line 69)
Paused at: errorField.textContent = message;  
Reason: Confirm the correct error span is updated.  

## Critical State Analysis
At the third breakpoint, inside the showError() function, the program was paused at the line errorField.textContent = message;.
At this moment, the debugger showed that fieldName was set to "email", and message held the text "Please enter a valid email address".
This step helped me understand how JavaScript directly interacts with HTML elements in real time.
