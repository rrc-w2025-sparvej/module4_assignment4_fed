# Debugging Report - MOvie night Survey form

## Step 1 - Breakpoint 1 (line 5)
pause at: form.addEventListener("submit", ...)
reason of chosing: This is the entry point for all validation logic.
after stepping: code runs preventdefault(), clears previous errors .

## Breakpoint 2 - Email Regex Validation line(12)
pause at: Inside validateForm() at  
if (!emailPattern.test(email.value.trim())) 
reason of chosing: To verify input value and regex behavior
after stepping:  Execution moves to showError("email", "Please enter a valid email address").


## Breakpoint 3- Error Message Display (line 69)
pause at: Inside showError() at errorField.textContent = message;` 
reason of chosing:   Confirms that the correct error <span> is targeted and updated.  
after stepping: the message appears beside the input and .error-visible is applied.


## Critical State Analysis
At the third breakpoint, inside the showError() function, the program was paused at the line errorfield.textContent = message;
This state was critical because it represented the moment where the program visually communicates validation feedback to the user — the bridge between logic and user experience.
When I stepped over this line, the error text instantly appeared below the email input in the browser, confirming that the DOM update worked exactly as expected.