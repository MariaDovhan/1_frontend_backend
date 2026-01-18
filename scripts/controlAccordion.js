const accordion = document.getElementById('accordionExample');

function restoreAccordion() {
    fetch('../backend/getAccordion.php')
    .then(r => r.json())
    .then(data => {
        accordion.innerHTML = '';
        const items = Array.isArray(data.items) ? data.items : [];
        items.forEach(createAccordionItem);
    });
}

restoreAccordion();

document.getElementById('accordion-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const item = {
        id: Date.now(),
        header: document.getElementById('label-text').value,
        content: document.getElementById('content-text').value
    };

    createAccordionItem(item);
    saveAccordionItemToServer(item);

    document.getElementById('accordion-form').reset();
});

function createAccordionItem(item) {
    const div = document.createElement('div');
    div.className = 'accordion-item';
    div.dataset.id = item.id

    div.innerHTML = `
        <h2 class='accordion-header' id='heading-${item.id}'>
            <button class='accordion-button collapsed' type='button' 
                data-bs-toggle='collapse' data-bs-target='#collapse-${item.id}'>
                ${item.header}
            </button>
            <button class='delete-accordion-item-button'>
                <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'>
                    <path d='M160 256H96a32 32 0 0 1 0-64h256V95.936a32 32 0 0 1 32-32h256a32 32 0 0 1 32 32V192h256a32 32 0 1 1 0 64h-64v672a32 32 0 0 1-32 32H192a32 32 0 0 1-32-32V256zm448-64v-64H416v64h192zM224 896h576V256H224v640zm192-128a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32zm192 0a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32z'></path>
                </svg>
            </button>
        </h2>
        <div id='collapse-${item.id}' class='accordion-collapse collapse'
            data-bs-parent='#accordionExample'>
            <div class='accordion-body'>
                ${item.content}
            </div>
        </div>`;

    div.querySelector('.delete-accordion-item-button').addEventListener('click', () => {
        deleteAccordionItem(item.id);
    });

    accordion.appendChild(div);
}

function saveAccordionItemToServer(item) {
    fetch('../backend/saveAccordionItem.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({item})
    })
}

function deleteAccordionItem(id) {
    fetch('../backend/deleteAccordionItem.php', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({id})
    })
    .then(() => {
        document.querySelector(`[data-id='${id}']`)?.remove();
    });
}