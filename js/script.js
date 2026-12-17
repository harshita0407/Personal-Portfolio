const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    section.classList.add('hidden');
    observer.observe(section);
});

const contactForm = document.querySelector('#contactForm');

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    alert('Thank you! Your message has been received.');

    contactForm.reset();
});

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach((link) => {
    link.addEventListener('click', function () {

        navLinks.forEach((item) => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });
});

// Navbar Links
const navLinksContainer = document.querySelector('.nav-links')
const navbarLinks = [
    {linkName: 'Home',
     linkedPath : "#home"
    },
      {linkName: 'About',
     linkedPath : "#about"
    },
      {linkName: 'Skills',
     linkedPath : "#skills"
    },
      {linkName: 'Projects',
     linkedPath : "#projects"
    },
      {linkName: 'Contact',
     linkedPath : "#contact"
    },
]

function createLinks(item){
   let li = document.createElement('li')
   let a = document.createElement('a')
   a.setAttribute('href', `${item.linkedPath}`)
   a.textContent = `${item.linkName}`
   li.appendChild(a)
   navLinksContainer.appendChild(li)
}
navbarLinks.forEach((item)=>{
  
    createLinks(item)
 
})

// Skills section
const skillsContainer = document.querySelector('.skills-container')
const skills = [
  {
    name: "HTML5",
    description: "Semantic and structured web pages."
  },
  {
    name: "CSS3",
    description: "Responsive layouts and creative styling."
  },
  {
    name: "JavaScript",
    description: "Interactive websites and dynamic features."
  },
  {
    name: "React.js",
    description: "Component-based user interfaces."
  },
  {
    name: "Tailwind CSS",
    description: "Utility-first styling."
  },
  {
    name: "Git & GitHub",
    description: "Version control and project management."
  }
];

function skillCard(skill){
    let div = document.createElement('div')
    let h3 = document.createElement('h3')
    let p = document.createElement('p')
    h3.textContent = `${skill.name}`
    p.textContent = `${skill.description}`
    div.classList.add('skill-card')
    div.appendChild(h3)
    div.appendChild(p)
    skillsContainer.appendChild(div)
}
skills.forEach((skill)=>{
    skillCard(skill)
})

// Project Section

const projectsContainer = document.querySelector('.projects-container')
const projects = [
  {
    name: "Instagram UI",
    image: "./assets/images/InstagramUI.png",
    description: "A responsive Instagram-inspired frontend interface.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveDemo: "https://harshita0407.github.io/Instagram-UI/",
    github: "https://github.com/harshita0407/Instagram-UI.git"
  },
  {
    name: "Call App",
    image: "./assets/images/call-app.png",
    description: "A contact management application with dynamic cards and local storage.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveDemo: "https://harshita0407.github.io/Call-App/",
    github: "https://github.com/harshita0407/Call-App.git"
  },
  {
    name: "Job Tracking System",
    image: "assets/images/job-tracker.png",
    description: "A job management platform developed using PHP to help users manage and track their job applications and related activities.",
    tags: ["PHP", "MySQL", "HTML", "CSS"],
    liveDemo: "#",
    github: "https://github.com/harshita0407/Job-Tracking-System.git"
  },
  {
    name: "Ping Pong Score Keeper",
    image: "./assets/images/ping-pong.png",
    description: "A responsive score-tracking game where two players can compete, track scores, and set their winning target.",
    tags: ["HTML", "JavaScript", "Tailwind CSS"],
    liveDemo: "https://harshita0407.github.io/Ping-Pong-Score-Keeper",
    github: "https://github.com/harshita0407/Ping-Pong-Score-Keeper.git"
  }
];

function createProjectCard(card){

    let projectCard = document.createElement('div');
projectCard.classList.add('project-card');

let projectImage = document.createElement('div');
projectImage.classList.add('project-image');

let img = document.createElement('img');
img.src = `${card.image}`
img.alt = 'Instagram UI';

projectImage.appendChild(img);

let projectInfo = document.createElement('div');
projectInfo.classList.add('project-info');

let heading = document.createElement('h3');
heading.textContent = `${card.name}`

let description = document.createElement('p');
description.textContent = `${card.description}`

let projectTags = document.createElement('div');
projectTags.classList.add('project-tags');

card.tags.forEach(function(tag) {
    let span = document.createElement('span');
    span.textContent = tag;
    projectTags.appendChild(span);
});

let projectLinks = document.createElement('div');
projectLinks.classList.add('project-links');

let liveDemo = document.createElement('a');
liveDemo.href = `${card.liveDemo}`;
liveDemo.textContent = 'Live Demo';

let github = document.createElement('a');
github.href = `${card.github}`
github.textContent = 'GitHub';

projectLinks.append(liveDemo, github);

projectInfo.append(heading, description, projectTags, projectLinks);

projectCard.append(projectImage, projectInfo);
projectsContainer.appendChild(projectCard)
}

projects.forEach((card)=>{
    createProjectCard(card)
})