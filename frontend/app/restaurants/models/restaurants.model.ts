import type { User } from '../../users/models/user.model';

export interface Meal {
    id: number;
    order: number;
    name: string;
    price: number;
    ingredients: string;
    imageUrl: string | null;
    restaurantId: number;
}

export interface Restaurant {
    id: number;
    name: string;
    description: string;
    capacity: number;
    imageUrl: string;
    latitude: number;
    longitude: number;
    status: string | null;
    ownerId: number;
    owner?: Pick<User, 'id' | 'username' | 'role'> | null;
    meals: Meal[];
}
