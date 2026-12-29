export type Course = {
    id: number;
    trainer_id: number;
    title: string;
    description: string;
    trainer?: {
        id: number;
        name: string;
    };
};

export type CreateCourse = {
    title: string;
    description: string;
};