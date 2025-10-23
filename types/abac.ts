export interface ABAC {
  policies: Policy[];
  attributes: Attribute[];
}

export interface Policy {
  id: string;
  name: string;
  conditions: Condition[];
  action: string;
  effect: "allow" | "deny";
}

export interface Condition {
  attribute: string;
  operator: "equals" | "notEquals" | "greaterThan" | "lessThan" | "contains";
  value: string | number | boolean;
}

export interface Attribute {
  name: string;
  type: "string" | "number" | "boolean";
}
