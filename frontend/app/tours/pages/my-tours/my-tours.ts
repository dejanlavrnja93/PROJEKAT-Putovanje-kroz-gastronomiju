import { ToursService } from '../../services/tours.service';
import type { Tour } from '../../models/tours.model';

const toursService = new ToursService();

const list = document.querySelector<HTMLTableSectionElement>('#tours-list');
const message = document.querySelector<HTMLElement>('#tours-message');

if (!list || !message) {
    throw new Error('Tabela tura nije pronađena.');
}

const tableBody = list;
const statusMessage = message;

function renderTour(tour: Tour): void {
    const row = document.createElement('tr');

    const date = new Date(tour.dateTime);

    const values = [
        tour.name,
        tour.description,
        date.toLocaleString('sr-Latn-RS'),
        String(tour.maxGuests),
        tour.status ?? ''
    ];

    for (const value of values) {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.appendChild(cell);
    }

    const actions = document.createElement('td');

    const editLink = document.createElement('a');
    editLink.textContent = 'Izmeni';
    editLink.className = 'edit-button';
    editLink.href = `../edit-tour/edit-tour.html?id=${tour.id}`;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Obriši';
    deleteButton.className = 'delete-button';
    deleteButton.type = 'button';

    deleteButton.addEventListener('click', async () => {
        const confirmed = confirm('Da li želite da obrišete ovu turu?');

        if (!confirmed) {
            return;
        }

        try {
            await toursService.delete(tour.id);
            row.remove();

            statusMessage.textContent = tableBody.rows.length === 0
                ? 'Nemate kreiranih tura.'
                : 'Tura je uspešno obrisana.';
        } catch (error) {
            statusMessage.textContent = error instanceof Error
                ? error.message
                : 'Greška pri brisanju ture.';
        }
    });

    actions.append(editLink, deleteButton);
    row.appendChild(actions);
    tableBody.appendChild(row);
}

async function loadTours(): Promise<void> {
    const guideId = Number(localStorage.getItem('userId'));

    if (!Number.isInteger(guideId) || guideId <= 0) {
        statusMessage.textContent = 'Prijavite se kao vodič.';
        return;
    }

    try {
        statusMessage.textContent = 'Učitavanje tura...';

        const tours = await toursService.getByGuide(guideId);

        tableBody.replaceChildren();

        if (tours.length === 0) {
            statusMessage.textContent = 'Nemate kreiranih tura.';
            return;
        }

        statusMessage.textContent = '';

        for (const tour of tours) {
            renderTour(tour);
        }
    } catch (error) {
        statusMessage.textContent = error instanceof Error
            ? error.message
            : 'Greška pri učitavanju tura.';
    }
}
document.querySelector('#logout')?.addEventListener('click', () => {
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
});

loadTours();