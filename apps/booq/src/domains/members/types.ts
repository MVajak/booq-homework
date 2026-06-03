export type Role = 'OWNER' | 'MEMBER';

export interface Member {
  user_id: string;
  name: string;
  role: Role;
}
