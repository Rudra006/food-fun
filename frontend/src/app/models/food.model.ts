export interface User {
    id: number;
    email: string;
    full_name?: string;
    is_admin: boolean;
    created_at: string;
}

export interface Category {
    id: number;
    name: string;
    image_url?: string;
}

export interface FoodItem {
    id: number;
    name: string;
    description?: string;
    price: number;
    image_url?: string;
    category_id: number;
}

export interface OrderItem {
    food_item_id: number;
    quantity: number;
    price?: number;
}

export interface Order {
    id?: number;
    user_id?: number;
    address: string;
    status?: string;
    total_price?: number;
    created_at?: string;
    items: OrderItem[];
}
