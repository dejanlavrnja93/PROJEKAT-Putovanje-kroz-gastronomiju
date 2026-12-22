import type { User } from '../../users/models/user.model';

export interface KeyPoint {
    id: number;
    order: number;
    name: string;
    description: string;
    imageUrl: string;
    latitude: number;
    longitude: number;
    tourId: number;
}

export interface Tour {
    id: number;
    name: string;
    description: string;
    dateTime: string;
    maxGuests: number;
    status: string | null;
    guideId: number;
    guide?: Pick<User, 'id' | 'username' | 'role'> | null;
    keyPoints: KeyPoint[];
}
