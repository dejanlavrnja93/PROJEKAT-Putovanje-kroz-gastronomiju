import { ToursService } from '../../services/tours.service';

const toursService = new ToursService();

const form = document.querySelector<HTMLFormElement>('#create-tour-form');
const message = document.querySelector<HTMLElement>('#form-message');

if (!form || !message) {
    throw new Error('Forma za kreiranje ture nije pronađena.');
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    const name = String(formData.get('name') ?? '').trim();
    const description = String(formData.get('description') ?? '').trim();
    const dateTime = String(formData.get('dateTime') ?? '');
    const maxGuests = Number(formData.get('maxGuests'));

    const guideId = Number(localStorage.getItem('userId'));

    if (!name || !description || !dateTime) {
        message.textContent = 'Sva polja su obavezna.';
        return;
    }

    if (!Number.isInteger(maxGuests) || maxGuests < 1) {
        message.textContent = 'Unesite ispravan broj turista.';
        return;
    }

    if (!Number.isInteger(guideId) || guideId <= 0) {
        message.textContent = 'Prijavite se kao vodič.';
        return;
    }

    try {
        await toursService.create({
            name,
            description,
            dateTime,
            maxGuests,
            guideId
        });

        message.textContent = 'Uspešno kreirana tura!';
        form.reset();
    } catch (error) {
        message.textContent = error instanceof Error
            ? error.message
            : 'Došlo je do greške prilikom kreiranja ture.';
    }
});
