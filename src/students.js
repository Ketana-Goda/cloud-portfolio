// Edit this file to add real details. Anything in [brackets] is a placeholder.
const common = (name, dept) => ({
  education: [
    [`B.Tech, ${dept} Department`, '[College name], [Start year – End year]'],
    ['Intermediate / 12th', '[College or school name], [Year]'],
    ['School / 10th', '[School name], [Year]'],
  ],
  achievements: ['[Add an achievement]', '[Add a certification and its issuer]', '[Add another award or activity]'],
  contact: { Email: '[your email]', Phone: '[your phone number]', LinkedIn: '[your LinkedIn]', GitHub: '[your GitHub]' },
  technical: ['[Technical skill 1]', '[Technical skill 2]', '[Technical skill 3]'],
  soft: ['[Soft skill 1]', '[Soft skill 2]', '[Soft skill 3]'],
  projects: [1, 2, 3].map((n) => ({ title: `[Project ${n} title]`, text: '[What it does, your role and the tools used]' })),
  photo: null, // e.g. '/photos/name.jpg' (put the file in public/photos)
  name, dept,
});

export const students = {
  Thunder: { ...common('Sravanthi', 'AERO'), motif: 'music',
    sky: ['#1d1b4b', '#4a3f8f', '#9a7fc4'], accent: '#ffe58a',
    intro: 'An AERO student with a love for singing, stage performances and music.',
    about: 'Music is how Sravanthi spends her favourite hours. [Add a few lines about her goals and what drew her to AERO.]',
    heading: 'Voice and music', interests: ['Singing', 'Vocal performances', 'Music'] },
  Cumulus: { ...common('Ketana', 'CSM'), motif: 'dance',
    sky: ['#6b2f6e', '#c6618f', '#f6b6a8'], accent: '#ffe1ee',
    intro: 'A CSM student who thinks in rhythm, choreography and performance.',
    about: 'Dance is where Ketana expresses herself. [Add a few lines about her goals and what drew her to CSM.]',
    heading: 'In motion', interests: ['Dance', 'Choreography', 'Performances'] },
  Cirrus: { ...common('Rakshit', 'CSIT'), motif: 'art',
    sky: ['#174f73', '#3f93ad', '#f3c7a6'], accent: '#ffd08f',
    intro: 'A CSIT student who is drawn to painting, sketching and creative arts.',
    about: 'Rakshit likes to make things by hand and see ideas take shape. [Add a few lines about his goals and what drew him to CSIT.]',
    heading: 'The studio', interests: ['Painting', 'Sketching', 'Creative arts'] },
  Stratus: { ...common('Surya', 'CSE'), motif: 'photo',
    sky: ['#14284a', '#3d628f', '#b9a9cf'], accent: '#a9ecff',
    intro: 'A CSE student who looks at the world through photography and design.',
    about: 'Surya enjoys framing a moment and reshaping it on screen. [Add a few lines about his goals and what drew him to CSE.]',
    heading: 'Through the lens', interests: ['Photography', 'Digital art', 'Graphic design'] },
  Nimbus: { ...common('Lucky', 'MECH'), motif: 'sport',
    sky: ['#0d3b66', '#1f74b8', '#8fd3d0'], accent: '#d5ff8a',
    intro: 'A MECH student who is at home in sport and works best in a team.',
    about: 'Lucky enjoys being active and playing alongside others. [Add a few lines about his goals and what drew him to MECH.]',
    heading: 'On the field', interests: ['Sports', 'Athletic activities', 'Teamwork'] },
};
