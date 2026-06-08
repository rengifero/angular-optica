// models.ts
export class Credentials {
  username!: string;
  id!: string;
  token!: string;
  refreshToken!: string;
  expiresIn!: number;
  roles!: string[];
  email!: string;
  firstName!: string;
  lastName!: string;

  constructor(data: Partial<Credentials>) {
    Object.assign(this, data);
  }
}

export interface LoginContext {
  username: string;
  password?: string;
  remember: boolean;
}
