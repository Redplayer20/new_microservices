import { User } from "src/entity/users.entity";

export const userProviders = [
    {
        provide: 'USER_REPOSITORY',
        useValue: User,
    },
]