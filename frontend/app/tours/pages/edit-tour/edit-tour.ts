import { ToursService } from '../../services/tours.service';
import type { Tour } from '../../models/tours.model';

const toursService = new ToursService();

const form = document.querySelector<HTMLFormElement>('#edit-tour-form');
const message = document.querySelector<HTMLElement>('#form-message');

const nameInput = document.querySelector<HTMLInputElement>('#name');
const descriptionInput = document.querySelector<HTMLTextAreaElement>('#description');
const dateTimeInput = document.querySelector<HTMLInputElement>('#dateTime');
const maxGuestsInput = document.querySelector<HTMLInputElement>('#maxGuests');
const saveButton = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
const statusInput = document.querySelector<HTMLSelectElement>('#status');

if (!form || !message || !nameInput || !descriptionInput ||
    !dateTimeInput || !maxGuestsInput || !saveButton || !statusInput) {
    throw new Error('Forma za izmenu ture nije pronađena.');
}

const params = new URLSearchParams(window.location.search);
const tourId = Number(params.get('id'));

let currentTour: Tour | null = null;

function formatDateTime(value: string): string {
    const date = new Date(value);
    const localDate = new Date(
        date.getTime() - date.getTimezoneOffset() * 60000
    );

    return localDate.toISOString().slice(0, 16);
}

async function loadTour(): Promise<void> {
    if (!Number.isInteger(tourId) || tourId <= 0) {
        message!.textContent = 'Neispravan ID ture.';
        return;
    }

    try {
        message!.textContent = 'Učitavanje ture...';

        const tour = await toursService.getById(tourId);

        nameInput!.value = tour.name;
        descriptionInput!.value = tour.description;
        dateTimeInput!.value = formatDateTime(tour.dateTime);
        maxGuestsInput!.value = String(tour.maxGuests);
        statusInput!.value = tour.status ?? 'u pripremi'

        currentTour = tour;
        message!.textContent = '';
    } catch (error) {
        message!.textContent = error instanceof Error
            ? error.message
            : 'Greška pri učitavanju ture.';
    }
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!currentTour) {
        message.textContent = 'Tura nije učitana.';
        return;
    }

    const name = nameInput.value.trim();
    const description = descriptionInput.value.trim();
    const dateTime = dateTimeInput.value;
    const maxGuests = Number(maxGuestsInput.value);

    if (!name || !description || !dateTime) {
        message.textContent = 'Sva polja su obavezna.';
        return;
    }

    if (!Number.isInteger(maxGuests) || maxGuests < 1) {
        message.textContent = 'Unesite ispravan broj turista.';
        return;
    }

    try {
        saveButton.disabled = true;
        saveButton.classList.add('is-loading');

        currentTour = await toursService.update(tourId, {
            name,
            description,
            dateTime,
            maxGuests,
            guideId: currentTour.guideId,
            status: statusInput.value,
            keyPoints: currentTour.keyPoints
        });

        message.textContent = 'Izmene su uspešno sačuvane.';
    } catch (error) {
        if(saveButton){
            saveButton.disabled = false;
        }
        message.textContent = error instanceof Error
            ? error.message
            : 'Greška pri izmeni ture.';
    }finally{
        saveButton.classList.remove('is-loading');
    }
});

loadTour();