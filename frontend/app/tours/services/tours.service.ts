import type { Tour } from '../models/tours.model';

type TourData = Pick<
    Tour,
    'name' | 'description' | 'dateTime' | 'maxGuests' | 'guideId'
> & Partial<Pick<Tour, 'status' | 'keyPoints'>>;

export class ToursService {
    private readonly apiUrl = 'http://localhost:5105/api/tours';

    private async request(
        url: string,
        options?: RequestInit
    ): Promise<Response> {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`Greška pri radu sa turama (${response.status}).`);
        }

        return response;
    }

    async getByGuide(guideId: number): Promise<Tour[]> {
        if (guideId <= 0) {
            throw new Error('Neispravan ID vodiča.');
        }

        const response = await this.request(
            `${this.apiUrl}?guideId=${guideId}`
        );

        return response.json();
    }

    async getById(id: number): Promise<Tour> {
        const response = await this.request(`${this.apiUrl}/${id}`);

        return response.json();
    }

    async create(tour: TourData): Promise<Tour> {
        const response = await this.request(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ...tour,
                status: 'u pripremi'
            })
        });

        return response.json();
    }

    async update(id: number, tour: TourData): Promise<Tour> {
        const response = await this.request(`${this.apiUrl}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(tour)
        });

        return response.json();
    }

    async delete(id: number): Promise<void> {
        await this.request(`${this.apiUrl}/${id}`, {
            method: 'DELETE'
        });
    }
}
