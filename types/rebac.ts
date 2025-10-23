export interface ReBAC {
  resources: Resource[];
  relations: Relation[];
}

export interface Resource {
  id: string;
  name: string;
  type: string;
}

export interface Relation {
  name: string;
  description: string;
}
