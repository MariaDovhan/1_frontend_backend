let currentVersion = null;
const container = document.getElementById('dynamic-accordion');

function getAccordion(data) {
    container.innerHTML = '';
    data.items.forEach(item => {
        const block = document.createElement('div');
        block.className = 'accordion-item';

        const header = document.createElement('div');
        header.className = 'accordion-header';
        header.textContent = item.header;

        const content = document.createElement('div');
        content.className = 'accordion-body';
        content.textContent = item.content;
        content.style.display = 'none';

        header.addEventListener('click', () => {
            content.style.display = content.style.display === 'none' ? 'block' : 'none';
        })
        block.append(header, content);
        container.appendChild(block);
    });
}

function loadAccordion() {
    fetch('../backend/getAccordion.php')
    .then(r => r.json())
    .then(getAccordion);
}

function checkUpdates() {
    fetch('../backend/getVersion.php')
    .then(r => r.text())
    .then(version => {
        if (currentVersion !== version) {
            currentVersion = version;
            loadAccordion();
        }
    });
}

loadAccordion();
setInterval(checkUpdates, 10000);