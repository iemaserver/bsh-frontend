// Study Abroad Program — Australia (UNSW, Sydney)
// To add a new day: copy one object in `days`, change the label/date/title/photos,
// and put the photo files in the public folder.

export const STUDY_ABROAD_PROGRAM = {
    title: 'Study Abroad Program — Australia',
    university: 'University of New South Wales (UNSW), Sydney',
    intro:
        'Students of the Institute of Engineering & Management (IEM), Kolkata, visited the University of New South Wales (UNSW), Sydney, Australia, as part of the Study Abroad Program. Photographs from each day of the programme are shared below.',
};

export const STUDY_ABROAD_DAYS = [
    {
        id: 'day-1',
        label: 'Day 1',
        date: '14 May 2025',
        title: 'Day 1 at UNSW, Australia',
        description: 'Day 1 of the Study Abroad Program at the University of New South Wales (UNSW), Sydney, Australia.',
        photos: [
            { src: '/unsw-day1-group-photo.jpeg', caption: 'Group photograph in front of UNSW Sydney' },
            { src: '/unsw-day1-lecture-hall.jpeg', caption: 'Students attending the session at UNSW' },
            { src: '/unsw-day1-session-audience.jpeg', caption: 'Session in progress at Mathews Theatres, UNSW' },
            { src: '/unsw-day1-speaker.jpeg', caption: 'Speaker addressing the students' },
        ],
    },
    {
        id: 'day-2',
        label: 'Day 2',
        date: '15 May 2025',
        title: 'Day 2 at UNSW, Australia',
        description: 'Day 2 of the Study Abroad Program at the University of New South Wales (UNSW), Sydney, Australia.',
        photos: [
            { src: '/unsw-day2-speaker-introduction.jpeg', caption: 'Guest session at UNSW — speaker introduction' },
            { src: '/unsw-day2-guest-speaker-session.jpeg', caption: 'Guest speaker addressing the students' },
            { src: '/unsw-day2-cyber-security-session.jpeg', caption: 'Session on cyber security trends' },
            { src: '/unsw-day2-student-interaction.jpeg', caption: 'Students interacting with the speaker' },
            { src: '/unsw-day2-data-engineering-session.jpeg', caption: 'Session on data engineering at Mathews Theatres, UNSW' },
            { src: '/unsw-day2-students-attending.jpeg', caption: 'Students attending the data engineering session' },
        ],
    },
    {
        id: 'day-3',
        label: 'Day 3',
        date: '16 May 2025',
        title: 'Day 3 at UNSW, Australia — ICELTS 2025, Day 1',
        description: 'Day 3 of the Study Abroad Program at the University of New South Wales (UNSW), Sydney, Australia, coinciding with Day 1 of ICELTS 2025 (International Conference on English Learning & Teaching Skills).',
        photos: [
            { src: '/unsw-day3-icelts-welcome-session.jpeg', caption: 'Welcome session — ICELTS 2025, Day 1, with online participants on screen' },
            { src: '/unsw-day3-icelts-book-of-abstracts-release-1.jpeg', caption: 'Release of the Book of Abstracts — ICELTS 2025' },
            { src: '/unsw-day3-icelts-book-of-abstracts-release-2.jpeg', caption: 'Release of the Book of Abstracts — ICELTS 2025' },
            { src: '/unsw-day3-icelts-book-of-abstracts-release-3.jpeg', caption: 'Release of the Book of Abstracts — ICELTS 2025' },
            { src: '/unsw-day3-icelts-dignitaries-mementos-1.jpeg', caption: 'Dignitaries with mementos during the ICELTS 2025 session' },
            { src: '/unsw-day3-icelts-dignitaries-mementos-2.jpeg', caption: 'Dignitaries and organisers at Mathews Theatres, UNSW' },
            { src: '/unsw-day3-icelts-technical-session.jpeg', caption: 'Technical session in progress at Mathews Theatres, UNSW' },
            { src: '/unsw-day3-icelts-paper-presentation-abstract.jpeg', caption: 'Student paper presentation at ICELTS 2025' },
            { src: '/unsw-day3-icelts-paper-presentation-literary-recovery.jpeg', caption: 'Student presentation on “Revolutionising Literary Recovery”' },
        ],
    },
    {
        id: 'day-4',
        label: 'Day 4',
        date: '17 May 2025',
        title: 'Day 4 at UNSW, Australia — ICELTS 2025, Day 2',
        description: 'Day 4 of the Study Abroad Program at the University of New South Wales (UNSW), Sydney, Australia, coinciding with Day 2 of ICELTS 2025 (International Conference on English Learning & Teaching Skills).',
        photos: [
            { src: '/unsw-day4-icelts-ai-solutions-session.jpeg', caption: 'Session on building AI solutions — ICELTS 2025, Day 2' },
            { src: '/unsw-day4-icelts-ai-solutions-audience.jpeg', caption: 'Speaker interacting with the audience during the AI solutions session' },
            { src: '/unsw-day4-icelts-publication-release-1.jpeg', caption: 'Dignitaries releasing a conference publication — ICELTS 2025' },
            { src: '/unsw-day4-icelts-publication-release-2.jpeg', caption: 'Dignitaries releasing a conference publication — ICELTS 2025' },
            { src: '/unsw-day4-icelts-ai-iot-literature-pedagogy.jpeg', caption: 'Session on “AI and IoT Impacting Literature and Pedagogy”' },
            { src: '/unsw-day4-icelts-speaker-addressing-audience.jpeg', caption: 'Speaker addressing the audience at Mathews Theatres, UNSW' },
            { src: '/unsw-day4-icelts-technical-session.jpeg', caption: 'Technical session in progress at Mathews Theatres, UNSW' },
        ],
    },
    {
        id: 'day-5',
        label: 'Day 5',
        date: '18 May 2025',
        title: 'Day 5 at UNSW, Australia — ICELTS 2025, Day 3',
        description: 'Day 5 of the Study Abroad Program at the University of New South Wales (UNSW), Sydney, Australia, coinciding with Day 3 of ICELTS 2025 (International Conference on English Learning & Teaching Skills).',
        photos: [
            { src: '/unsw-day5-icelts-quantum-ai-session.jpeg', caption: 'Session on Quantum AI innovations for fintech and cybersecurity — ICELTS 2025, Day 3' },
            { src: '/unsw-day5-icelts-quantum-finance-speaker-1.jpeg', caption: 'Speaker presenting on quantum computers in finance' },
            { src: '/unsw-day5-icelts-quantum-finance-speaker-2.jpeg', caption: 'Speaker presenting on quantum computers in finance' },
            { src: '/unsw-day5-icelts-memento-unsw-sign.jpeg', caption: 'Presentation of a memento in front of the UNSW Sydney sign' },
            { src: '/unsw-day5-icelts-delegates-discussion.jpeg', caption: 'Informal discussion among the delegates' },
            { src: '/unsw-day5-icelts-certificates-participants.jpeg', caption: 'Participants with their certificates' },
            { src: '/unsw-day5-icelts-group-with-certificates-1.jpeg', caption: 'Group photograph of participants with their certificates' },
            { src: '/unsw-day5-icelts-group-with-certificates-2.jpeg', caption: 'Group photograph of participants with their certificates' },
        ],
    },
    {
        id: 'lab-visit-1',
        label: 'Lab Visit 1 SAP 2025',
        date: '16 May 2025',
        title: 'Lab Visit 1 — State-of-the-Art Lab Visit at UNSW Sydney (SAP 2025)',
        description: 'State-of-the-Art Lab Visit at the University of New South Wales (UNSW), Sydney, Australia, as part of the Study Abroad Program (SAP) 2025.',
        photos: [
            { src: '/unsw-day3-lab-visit-guide-with-students.jpeg', caption: 'Students with their guide during the State-of-the-Art Lab Visit' },
            { src: '/unsw-day3-lab-visit-gas-distribution-panel.jpeg', caption: 'Gas distribution panel in the laboratory' },
            { src: '/unsw-day3-lab-visit-analytical-instruments.jpeg', caption: 'Analytical instruments in the laboratory' },
            { src: '/unsw-day3-lab-visit-equipment-briefing-1.jpeg', caption: 'Guide explaining laboratory equipment to the students' },
            { src: '/unsw-day3-lab-visit-equipment-briefing-2.jpeg', caption: 'Guide explaining laboratory equipment to the students' },
            { src: '/unsw-day3-lab-visit-instrument-demonstration.jpeg', caption: 'Students observing an instrument demonstration' },
            { src: '/unsw-day3-lab-visit-microscope-demonstration.jpeg', caption: 'Students watching a microscope demonstration' },
            { src: '/unsw-day3-lab-visit-research-laboratory.jpeg', caption: 'Research laboratory at UNSW' },
            { src: '/unsw-day3-lab-visit-group-photo-campus.jpeg', caption: 'Group photograph on the UNSW campus' },
        ],
    },
    {
        id: 'lab-visit-2',
        label: 'Lab Visit 2 SAP 2025',
        date: 'May 2025',
        title: 'Lab Visit 2 — AR/VR Lab (Oculus 3) at UNSW Sydney (SAP 2025)',
        description: 'Visit to the AR/VR Lab (Oculus 3) at the University of New South Wales (UNSW), Sydney, Australia, as part of the Study Abroad Program (SAP) 2025.',
        photos: [
            { src: '/unsw-lab-visit-2-briefing.jpeg', caption: 'Briefing at the AR/VR Lab, UNSW Sydney' },
            { src: '/unsw-lab-visit-2-vr-headsets-1.jpeg', caption: 'Students trying VR headsets at the AR/VR Lab' },
            { src: '/unsw-lab-visit-2-vr-headsets-2.jpeg', caption: 'Students and lab team during the VR demonstration' },
            { src: '/unsw-lab-visit-2-memento.jpeg', caption: 'Presentation of a memento to the AR/VR Lab team' },
        ],
    },
    {
        id: 'poster-presentation-1',
        label: 'Poster Presentation SAP 2025',
        date: '17 May 2025',
        title: 'Poster Presentation — ICELTS 2025, Day 2 (SAP 2025)',
        description: 'Poster Presentation during Day 2 of ICELTS 2025 at the University of New South Wales (UNSW), Sydney, Australia, as part of the Study Abroad Program (SAP) 2025.',
        photos: [
            { src: '/unsw-day4-poster-poster-discussion.jpeg', caption: 'Poster presentation at ICELTS 2025 — discussion at the poster board' },
            { src: '/unsw-day4-poster-students-working.jpeg', caption: 'Students working together on a laptop' },
            { src: '/unsw-day4-poster-author-digital-age.jpeg', caption: 'Poster presentation: “AI and the Role of the Author in the Digital Age”' },
            { src: '/unsw-day4-poster-posters-display.jpeg', caption: 'Posters on display at Mathews Theatres, UNSW' },
        ],
    },
    {
        id: 'oral-presentation',
        label: 'Oral Presentation SAP 2025',
        date: 'May 2025',
        title: 'Students Oral Presentation at UNSW Sydney (SAP 2025)',
        description: 'Oral presentations by student teams at the University of New South Wales (UNSW), Sydney, Australia, as part of the Study Abroad Program (SAP) 2025.',
        photos: [
            { src: '/unsw-oral-presentation-roleverse.jpeg', caption: 'Team presentation: “Roleverse” — experience your career like video games' },
            { src: '/unsw-oral-presentation-neuropacker.jpeg', caption: 'Team presentation: “NeuroPacker” — AI-powered return prediction before shipping' },
            { src: '/unsw-oral-presentation-neuropacker-students.jpeg', caption: 'Students during the team presentations' },
            { src: '/unsw-oral-presentation-billaboost.jpeg', caption: 'Team presentation: “Billaboost” — intelligent time and productivity tracking' },
            { src: '/unsw-oral-presentation-sortease.jpeg', caption: 'Team presentation: “SortEase” — AI-powered inbox command center' },
            { src: '/unsw-oral-presentation-architecture-diagram.jpeg', caption: 'Student presenting a system architecture diagram' },
        ],
    },
    {
        id: 'lab-visit-3',
        label: 'Lab Visit 3 SAP 2025',
        date: 'May 2025',
        title: 'Lab Visit 3 — Research Instrumentation Lab at UNSW Sydney (SAP 2025)',
        description: 'Visit to a research instrumentation laboratory at the University of New South Wales (UNSW), Sydney, Australia, as part of the Study Abroad Program (SAP) 2025.',
        photos: [
            { src: '/unsw-lab-visit-3-stereo-microscope.jpeg', caption: 'Digital stereo microscope with camera attachment in the laboratory' },
            { src: '/unsw-lab-visit-3-uv-vis-spectrophotometer.jpeg', caption: 'UV-Vis spectrophotometer and supporting equipment in the laboratory' },
        ],
    },
    {
        id: 'guest-lecture-ai-ml',
        label: 'Guest Lecture SAP 2025',
        date: 'June 2025',
        title: 'Guest Lecture — “Rewriting the Rules of Learning: AI & ML in Modern Education” (SAP 2025)',
        description: 'Guest lecture by Steve Solanki, CEO of Intuition SofTech and Siam SofTech Solutions, for the students of the Study Abroad Program (SAP) 2025 in Sydney, Australia.',
        photos: [
            { src: '/unsw-sap-guest-lecture-ai-ml-modern-education.jpeg', caption: 'Title slide: “Rewriting the Rules of Learning: AI & ML in Modern Education”' },
            { src: '/unsw-sap-guest-lecture-speaker-about-me.jpeg', caption: 'Speaker introduction during the guest lecture' },
        ],
    },
    {
        id: 'smart-systems-symposium',
        label: 'Smart Systems Symposium SAP 2025',
        date: 'May 2025',
        title: 'Smart Systems Symposium — AI, ML and Deep Learning (SAP 2025)',
        description: 'Session at the Smart Systems Symposium attended by the students of the Study Abroad Program (SAP) 2025 in Sydney, Australia.',
        photos: [
            { src: '/unsw-sap-smart-systems-symposium-session.jpeg', caption: 'Students attending a session at the Smart Systems Symposium' },
        ],
    },
    {
        id: 'guest-lecture-machine-learning',
        label: 'Guest Lecture: Machine Learning SAP 2025',
        date: '30 May 2025',
        title: 'Guest Lecture — Machine Learning: Supervised Learning (SAP 2025)',
        description: 'Guest lecture on machine learning, covering supervised learning, delivered to the students of the Study Abroad Program (SAP) 2025 at UNSW Sydney, Australia.',
        photos: [
            { src: '/unsw-guest-lecture-machine-learning-supervised-learning.jpeg', caption: 'Guest speaker presenting “Machine Learning: Supervised Learning”' },
            { src: '/unsw-guest-lecture-machine-learning-speaker.jpeg', caption: 'Guest speaker during the machine learning lecture' },
        ],
    },
    {
        id: 'guest-lecture-cybersecurity',
        label: 'Guest Lecture: Cybersecurity SAP 2025',
        date: '31 May 2025',
        title: 'Guest Lecture — “Cybersmart: Building Awareness, Skills & Security Mindsets” (SAP 2025)',
        description: 'Guest lecture on cybersecurity by Sayan Raha, Cybersecurity Test Lead, for the students of the Study Abroad Program (SAP) 2025 in Sydney, Australia.',
        photos: [
            { src: '/unsw-guest-lecture-cybersecurity-professional-overview.jpeg', caption: 'Speaker’s professional overview slide during the cybersecurity lecture' },
            { src: '/unsw-guest-lecture-cybersecurity-cybersmart-session.jpeg', caption: 'Session on “Cybersmart: Building Awareness, Skills & Security Mindsets”' },
        ],
    },
    {
        id: 'guest-lecture-data-fabric-ai-foundry',
        label: 'Guest Lecture: Data Fabric to AI Foundry SAP 2025',
        date: '31 May 2025',
        title: 'Guest Lecture — “From Data Fabric to AI Foundry: Building the Essential Infrastructure for Intelligent Systems” (SAP 2025)',
        description: 'Guest lecture by Michael John Peña, Data and AI Director at Playtime Solutions, for the students of the Study Abroad Program (SAP) 2025 in Sydney, Australia.',
        photos: [
            { src: '/unsw-guest-lecture-data-fabric-speaker-introduction.jpeg', caption: 'Speaker introduction at the start of the lecture' },
            { src: '/unsw-guest-lecture-data-fabric-ai-foundry-session.jpeg', caption: 'Title slide: “From Data Fabric to AI Foundry”' },
        ],
    },
    {
        id: 'group-photographs-campus',
        label: 'Group Photographs SAP 2025',
        date: 'May 2025',
        title: 'Group Photographs — SAP 2025 Students at the UNSW Campus',
        description: 'Group photographs of the students and faculty of the Study Abroad Program (SAP) 2025 at the University of New South Wales (UNSW), Sydney, Australia.',
        photos: [
            { src: '/unsw-sap-group-photo-campus-steps-1.jpeg', caption: 'SAP 2025 students and faculty on the UNSW campus steps' },
            { src: '/unsw-sap-group-photo-campus-steps-2.jpeg', caption: 'SAP 2025 group photograph at the UNSW campus' },
        ],
    },
    {
        id: 'media-coverage',
        label: 'Media Coverage SAP 2025',
        date: 'May 2025',
        layout: 'documents',
        title: 'Media Coverage — Study Abroad Program and ICELTS 2025 at UNSW',
        description: 'Press coverage in English, Bengali and Hindi newspapers of the Study Abroad Program and of ICAELS-2025 and ICELTS-2025 at the University of New South Wales (UNSW), Sydney, Australia.',
        photos: [
            { src: '/media-coverage-sap-2025-english-report.jpeg', caption: 'English-language report: “Scholars from around the globe converge at UNSW for ICAELS-2025 and ICELTS-2025” (24 May 2025)' },
            { src: '/media-coverage-sap-2025-english-report-page.jpeg', caption: 'English-language report as published on the newspaper page' },
            { src: '/media-coverage-sap-2025-bengali-icaels-icelts-report.jpeg', caption: 'Bengali-language report on ICAELS-2025 and ICELTS-2025 at UNSW' },
            { src: '/media-coverage-sap-2025-bengali-icaels-icelts-report-screenshot.jpeg', caption: 'Bengali-language report on ICAELS-2025 and ICELTS-2025 (screenshot)' },
            { src: '/media-coverage-sap-2025-hindi-icaels-icelts-report.jpeg', caption: 'Hindi-language report on ICAELS-2025 and ICELTS-2025 at UNSW (24 May 2025)' },
            { src: '/media-coverage-sap-2025-hindi-icaels-icelts-report-screenshot.jpeg', caption: 'Hindi-language report on ICAELS-2025 and ICELTS-2025 (screenshot)' },
            { src: '/media-coverage-sap-2025-bengali-study-abroad-report.jpeg', caption: 'Bengali-language report on the Study Abroad Program and the Smart Systems Symposium, Sydney' },
            { src: '/media-coverage-sap-2025-bengali-study-abroad-report-screenshot.jpeg', caption: 'Bengali-language report on the Study Abroad Program (screenshot)' },
        ],
    },
];

// Countries shown on the main "Study Abroad Program" page and in the menu.
// To add a new country later:
//  1. Add an object here (id, name, path, university, cover photo, summary).
//  2. Create a page + data file for it (copy StudyAbroad.jsx / this file's STUDY_ABROAD_DAYS).
//  3. Add a Route in src/App.js and a child item under "Study Abroad Program" in the Navbar.
export const STUDY_ABROAD_COUNTRIES = [
    {
        id: 'australia',
        name: 'Australia',
        path: '/study-abroad/australia',
        university: 'University of New South Wales (UNSW), Sydney',
        cover: '/unsw-day1-group-photo.jpeg',
        year: '2025',
        summary: 'Study Abroad Program 2025 at UNSW Sydney — daily photographs, ICELTS 2025 and a State-of-the-Art Lab Visit.',
    },
];
