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
];
