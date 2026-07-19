export type Priority = 'low' | 'medium' | 'high';
export type Status = 'pending' | 'in-progress' | 'completed';
export interface Task {
    id: number;
    uuid: string;
    title: string;
    description: string;
    priority: Priority;
    status: Status;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateTaskDTO {
    title: string;
    description: string;
    priority: Priority;
}
export interface UpdateTaskDTO {
    title?: string;
    description?: string;
    priority?: Priority;
    status?: Status;
}