// Project Data
const projectData = {
    'project-1': {
        title: 'Project 1',
        description: '<p>Description of your first project goes here. Add details about the technologies used, features implemented, and challenges overcome.</p>'
    },
    'project-2': {
        title: 'Project 2',
        description: '<p>Description of your second project goes here. Explain what makes this project unique and what you learned from it.</p>'
    },
    'project-3': {
        title: 'Project 3',
        description: '<p>Description of your third project goes here. Share the goals of the project and the results achieved.</p>'
    },
    'project-4': {
        title: 'Project 4',
        description: '<p>Description of your fourth project goes here. Highlight key features and technical implementations.</p>'
    },
    'project-5': {
        title: 'Project 5',
        description: '<p>Description of your fifth project goes here. Describe the problem solved and the impact of the solution.</p>'
    }
};

// Modal Elements
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const closeModal = document.querySelector('.close-modal');

// Timeline Items
const timelineItems = document.querySelectorAll('.timeline-item');

// Open Modal
timelineItems.forEach(item => {
    item.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        const project = projectData[projectId];
        
        if (project) {
            modalTitle.textContent = project.title;
            modalDescription.innerHTML = project.description;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close Modal
closeModal.addEventListener('click', function() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close Modal on Outside Click
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close Modal on Escape Key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
});
