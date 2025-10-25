// Storage keys
const CHECKLIST_KEY = 'digital_identity_checklist';

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    const modal = document.getElementById('contentModal');
    const modalContent = document.getElementById('modalContent');
    const closeModal = document.querySelector('.close-modal');
    const expandButtons = document.querySelectorAll('.expand-btn');
    const resetCardButton = document.querySelector('.reset-btn');
    const checklistItems = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    const resetChecklistButton = document.querySelector('.reset-checklist');

    // Load saved checklist state
    loadChecklistState();

    // Card flip animation
    cards.forEach(card => {
        card.addEventListener('mouseleave', () => {
            const cardInner = card.querySelector('.card-inner');
            cardInner.style.transform = 'rotateY(0deg)';
        });
    });

    // Modal handling
    expandButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const contentType = e.target.dataset.content;
            const content = document.getElementById(`${contentType}-content`).cloneNode(true);
            modalContent.innerHTML = '';
            modalContent.appendChild(content);
            content.style.display = 'block';
            modal.style.display = 'block';
        });
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Reset cards button
    resetCardButton.addEventListener('click', () => {
        cards.forEach(card => {
            const cardInner = card.querySelector('.card-inner');
            cardInner.style.transform = 'rotateY(0deg)';
        });
    });

    // Checklist functionality
    checklistItems.forEach(item => {
        item.addEventListener('change', saveChecklistState);
    });

    resetChecklistButton.addEventListener('click', () => {
        checklistItems.forEach(item => {
            item.checked = false;
        });
        saveChecklistState();
    });
});

// Save checklist state to localStorage
function saveChecklistState() {
    const checklist = {};
    document.querySelectorAll('.checklist-item input[type="checkbox"]').forEach(item => {
        checklist[item.id] = item.checked;
    });
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklist));
}

// Load checklist state from localStorage
function loadChecklistState() {
    const savedState = localStorage.getItem(CHECKLIST_KEY);
    if (savedState) {
        const checklist = JSON.parse(savedState);
        Object.entries(checklist).forEach(([id, checked]) => {
            const checkbox = document.getElementById(id);
            if (checkbox) {
                checkbox.checked = checked;
            }
        });
    }
}