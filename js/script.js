document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("jobForm");

    if (!form) {
        alert("Form not found");
        return;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const nameRegex = /^[A-Za-z. \s]+$/;
        const phoneRegex = /^[0-9]{10}$/;
        const pincodeRegex = /^[0-9]{6}$/;
        const yearRegex = /^(19|20)\d{2}$/;
        const percentRegex = /^(\d{1,2}(\.\d{1,2})?|100)$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const genderElement = document.querySelector('input[name="gender"]:checked');
        const selectedGender = genderElement ? genderElement.value : "";
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phoneNumber").value.trim();
        const dob = document.getElementById("dob").value.trim();
        const addressLine1 = document.getElementById("addressLine1").value.trim();
        const addressLine2 = document.getElementById("addressLine2").value.trim();
        const city = document.getElementById("city").value.trim();
        const state = document.getElementById("state").value.trim();
        const pincode = document.getElementById("pincode").value.trim();
        const qualification = document.getElementById("qualification").value.trim();
        const specialization = document.getElementById("specialization").value.trim();
        const institutionName = document.getElementById("institutionName").value.trim();
        const yearofPassing = document.getElementById("yearofPassing").value.trim();
        const percentCgpa = document.getElementById("percentCgpa").value.trim();
        const experience = document.getElementById("experience").value.trim();
        const validSkills = document.querySelectorAll('input[name="skills"]:checked');
        const skills = [];

        let errors = [];
        let valid = true;
        if (name == "") { 
            errors.push("Name is required");
        } else if (!nameRegex.test(name)) {
            errors.push("Name must contain only alphabets");
        }

        if (email == "") { 
            errors.push("Email is required");
        } else if (!emailRegex.test(email)) {
            errors.push("Enter a valid email address");
        }

        if (phone == "") { 
            errors.push("Phone number is required");
        } else if (!phoneRegex.test(phone)) {
            errors.push("Please enter valid Phone Number");
        }

        if (dob == "") { 
            errors.push("Date of Birth is required");
        }  

        if (!genderElement) {
            errors.push("Gender is required");
        }

        if (addressLine1 == "") { 
            errors.push("Address Line 1 is required");
        }   

        if (addressLine2 == "") { 
            errors.push("Address Line 2 is required");
        }   
    
        if (city == "") { 
            errors.push("City is required");
        } else if (!nameRegex.test(city)) {
            errors.push("City must contain only alphabets");
        }

        if (state == "") { 
            errors.push("State is required");
        } else if (!nameRegex.test(state)) {
            errors.push("State must contain only alphabets");
        }

        if (pincode == "") { 
            errors.push("Pincode is required");
        } else if (!pincodeRegex.test(pincode)) {
            errors.push("Enter valid Pincode with 6 digits");
        }

        if( qualification =="") {
            errors.push("Qualification is required");
        }
    
        if (specialization == "") { 
            errors.push("specialization is required");
        } 

        if (institutionName == "") { 
            errors.push("Institution Name is required");
        } 

        if (yearofPassing == "") { 
            errors.push("Year of passing is required");
        } else if (!yearRegex.test(yearofPassing)) {
            errors.push("Enter a valid Year (e.g., 2022)");
        }

        if (percentCgpa == "") { 
            errors.push("Percent/Cgpa is required");
        } else if (!percentRegex.test(percentCgpa)) {
            errors.push("Enter valid Percentage or CGPA");
        }

        if( experience =="") {
            errors.push("Experience is required");
        }

        if (validSkills.length === 0) {
            errors.push("Select at least one skill");
        }

        if (errors.length > 0) {
            alert(errors.join("\n"));
            return;
        }
        document.querySelectorAll("input[type=checkbox]:checked").forEach(skill => {
            skills.push(skill.value);
        });
        const jobSeeker = {
            name: name,
            email: email,
            phone: phone,
            dob: dob,
            gender: selectedGender,
            addressLine1: addressLine1,
            addressLine2: addressLine2,
            city: city,
            state: state,
            pincode: pincode,
            qualification: qualification,
            specialization: specialization,
            institutionName: institutionName,
            yearofPassing: yearofPassing,
            percentCgpa: percentCgpa,
            experience: experience,
            skills: skills
        };
        localStorage.setItem("jobSeekerData", JSON.stringify(jobSeeker));
        window.location.href = "preview.html";
    });
});