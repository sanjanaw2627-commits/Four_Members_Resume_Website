
/* =====================================
   FOUR MEMBERS RESUME AND BIODATA WEBSITE
===================================== */

// FOUR MEMBERS' INFORMATION

const members = {

    1: {
        name: "Rakshita Sadare",
        photo: "images/member1.jpg",
        designation: "Professional Profile",

        // RESUME DETAILS
        objective: "To obtain a challenging position where I can use my knowledge, skills and abilities for professional growth.",

        education: [
            "SSLC - Shri Markandey High School - 2022",
            "Diploma - Government Polytechnic Hubli - 2025",
            "Degree - Smt. Kamala and Sri Venkappa M. Agadi College of Engineering & Technology - 2025"
        ],

        skills: [
            "Communication Skills",
            "Computer Knowledge",
            "Problem Solving",
            "Team Work"
        ],

        experience: ["Fresher"],

        certifications: [
            "Computer Course",
            "Technical Training"
        ],

        achievements: [
            "Participated in technical events",
            "Academic achievements"
        ],

        // BIODATA DETAILS
        dob: "27/04/2006",
        gender: "Female",
        nationality: "Indian",
        father: "Sanjay Sadare",
        mother: "Renuka Sadare",
        sister: "1",
        brother:"1",
        address: "Ranadamma Colony 1st Cross,Nekar nagar,Hubli-580024",
        mobile: "8277528706",
        email: "rakshitasadare@gmail.com",
        languages: "English, Hindi, Kannada,Marathi",
        hobbies: "Reading, Sports"
    },

    2: {
        name: "Sanjana Wadekar",
        photo: "images/member2.jpg",
        designation: "Professional Profile",

        objective: "To develop my professional career and contribute to an organization.",

        education: [
            "SSLC - Sacred Heart English Medium School Vidya nagar Hubli",
            "Diploma- Government Polythenic for Women's",
            "Degree - Smt. Kamala and Sri Venkappa M. Agadi College of Engineering & Technology"
        ],

        skills: [
            "Communication",
            "Computer Skills",
            "Leadership"
        ],

        experience: ["Fresher"],
        certifications: ["Technical Certification"],
        achievements: ["Academic Achievement"],

        dob: "26/02/2007",
        gender: "Female",
        nationality: "Indian",
        father: "Vasudev Wadekar",
        mother: "Shilpa Wadekar",
        address: "3rd Cross Sainagar Unkal Hubli-580031",
        mobile: "9482594905",
        email: "sanjanaw2627@gmail.com",
        languages: "English, Hindi, Kannada,Marathi",
        hobbies: "Music, Reading"
    },

    3: {
        name: "Sana Babakkanavar",
        photo: "images/member3.jpg",
        designation: "Professional Profile",

        objective: "To work in a professional environment and improve my technical knowledge.",

        education: [
            "SSLC - Leamington girls high school",
            "Diploma - Govt polytechnic for women's",
            "Degree - Smt. Kamala and Sri Venkappa M. Agadi College of Engineering and Technology "
        ],

        skills: [
            "Technical Skills",
            "Computer Knowledge",
            "Team Work"
        ],

        experience: ["Fresher"],
        certifications: ["Technical Certification"],
        achievements: ["Academic Achievement"],

        dob: "03/12/2004",
        gender: "Female",
        nationality: "Indian",
        father: "Shareef Babakkanavar",
        mother: "Reshma Babakkanavar",
        address: "Swaraj nagar mantur road hubli",
        mobile: "+91 94832 25159",
        email: "sanaqueen931@gmail.com",
        languages: "English, Hindi, Kannada",
        hobbies: "Sports, Travelling"
    },

    4: {
        name: "Chetana S.K",
        photo: "images/member4.jpg",
        designation: "Professional Profile",

        objective: "To build a successful career using my knowledge and abilities.",

        education: [
            "SSLC - Krcrs",
            "PUC - Vidya Niketan",
            "Degree - Smt. Kamala and Sri Venkappa M. Agadi College of Engineering and Technology"
        ],

        skills: [
            "Communication Skills",
            "Computer Knowledge",
            "Problem Solving"
        ],

        experience: ["Fresher"],
        certifications: ["Technical Certification"],
        achievements: ["Academic Achievement"],

        dob: "22/9/2006",
        gender: "Female",
        nationality: "Indian",
        father: "Sharanappa",
        mother: "Soujanya",
        address: "Tq/kushtagi dis/koppal tawaragera",
        mobile: "+91 8073 845 775",
        email: "chetanaskannal2005@gmail.com ",
        languages: "English, Hindi, Kannada,Telagu",
        hobbies: "Reading, Travelling"
    }

};


// =====================================
// OPEN RESUME OR BIODATA
// =====================================

function viewProfile(memberNumber, profileType) {

    window.location.href =
        "profile.html?member=" + memberNumber +
        "&type=" + profileType;

}


// =====================================
// DISPLAY LIST INFORMATION
// =====================================

function displayList(elementId, items) {

    const element = document.getElementById(elementId);

    if (!element) return;

    element.replaceChildren();

    if (!Array.isArray(items)) {
        element.textContent = items || "";
        return;
    }

    const ul = document.createElement("ul");

    items.forEach(function(item) {

        const li = document.createElement("li");

        li.textContent = item;

        ul.appendChild(li);

    });

    element.appendChild(ul);

}


// =====================================
// SAFELY DISPLAY TEXT
// =====================================

function setText(elementId, value) {

    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = value || "";
    }

}


// =====================================
// LOAD SELECTED MEMBER PROFILE
// =====================================

function loadProfile() {

    // GET MEMBER NUMBER AND PROFILE TYPE

    const params = new URLSearchParams(
        window.location.search
    );

    const memberNumber = params.get("member");

    const profileType = params.get("type");

    // GET SELECTED MEMBER INFORMATION

    const member = members[memberNumber];

    if (!member) {
        document.body.textContent =
            "Member information not found. Please return to Home.";
        return;
    }

    if (profileType !== "resume" &&
        profileType !== "biodata") {

        document.body.textContent =
            "Invalid profile type. Please return to Home.";
        return;
    }


    // =================================
    // SHOW ONLY SELECTED DOCUMENT
    // =================================

   const resume = document.getElementById("resumeSection");
const biodata = document.getElementById("biodataSection");

if (profileType === "resume") {

    resume.style.display = "block";
    biodata.style.display = "none";

} else if (profileType === "biodata") {

    resume.style.display = "none";
    biodata.style.display = "block";

}


    // =================================
    // CHANGE PAGE DESIGN AND TITLE
    // =================================

    const profilePage =
        document.getElementById("profilePage");

    if (profilePage) {

        profilePage.className =
            profileType === "resume"
            ? "profile-page resume-page"
            : "profile-page biodata-page";

    }

    setText(
        "pageTitle",
        profileType === "resume"
        ? "Professional Resume"
        : "Personal Biodata"
    );


    // =================================
    // RESUME INFORMATION
    // =================================

    setText("memberName", member.name);

    setText("memberDesignation", member.designation);

    setText("objective", member.objective);

    displayList("education", member.education);

    displayList("skills", member.skills);

    displayList("experience", member.experience);

    displayList("certifications", member.certifications);

    displayList("achievements", member.achievements);


    // RESUME PHOTO

    const profilePhoto =
        document.getElementById("profilePhoto");

    if (profilePhoto) {

        profilePhoto.src = member.photo;

        profilePhoto.alt = member.name;

    }


    // =================================
    // BIODATA INFORMATION
    // =================================

    setText("bioName", member.name);

    setText("dob", member.dob);

    setText("gender", member.gender);

    setText("nationality", member.nationality);

    setText("father", member.father);

    setText("mother", member.mother);

    setText("mobile", member.mobile);

    setText("email", member.email);

    setText("address", member.address);

    setText("languages", member.languages);

    setText("hobbies", member.hobbies);


    // BIODATA PHOTO

    const bioPhoto =
        document.getElementById("bioPhoto");

    if (bioPhoto) {

        bioPhoto.src = member.photo;

        bioPhoto.alt = member.name;

    }


    // BIODATA EDUCATION AND SKILLS

    displayList("bioEducation", member.education);

    displayList("bioSkills", member.skills);

}


// =====================================
// RUN WHEN PROFILE PAGE OPENS
// =====================================

if (
    window.location.pathname.endsWith("profile.html")
) {

    loadProfile();

}
